# v0.2.20
# { "Depends": "py-genlayer:1jb45aa8ynh2a9c9xn3b7qqh8sm5q93hwfp7jqmwsfhh8jpz09h6" }

from genlayer import *
from dataclasses import dataclass
import json


@allow_storage
@dataclass
class Startup:
    id: u256
    owner: Address

    category: str
    title: str
    description: str

    market_score: u256
    revenue_score: u256
    innovation_score: u256

    overall_score: u256

    ai_summary: str


class StartupValidator(gl.Contract):

    next_id: u256
    startups: DynArray[Startup]
    users: DynArray[Address]

    def __init__(self):
        self.next_id = u256(0)
        self.startups = []
        self.users = []

    @gl.public.write
    def submit_startup(
        self,
        category: str,
        title: str,
        description: str
    ):

        sender = gl.message.sender_address

        if len(title) < 3:
            raise gl.vm.UserError("title too short")

        if len(description) < 20:
            raise gl.vm.UserError("description too short")

        if len(description) > 2000:
            raise gl.vm.UserError("description too long")

        payload = json.dumps({
            "category": category,
            "title": title,
            "description": description
        })

        def leader_fn():

            prompt = f"""
            You are a startup investment analyst.

            Evaluate the startup below.

            Category:
            {category}

            Title:
            {title}

            Description:
            {description}

            Score each category from 0 to 100.

            Rules:

            - market_score evaluates market demand
            - revenue_score evaluates monetization potential
            - innovation_score evaluates uniqueness
            - summary must be between 50 and 300 characters
            - return valid JSON only
            - do not use markdown

            Return EXACTLY:

            {{
                "market_score": 80,
                "revenue_score": 75,
                "innovation_score": 90,
                "summary": "Detailed explanation of the startup strengths and weaknesses."
            }}
            """

            raw = gl.nondet.exec_prompt(prompt)

            raw = raw.replace("```json", "")
            raw = raw.replace("```", "")

            return raw


        def validator_fn(result):

            if not isinstance(result, gl.vm.Return):
                return False

            try:

                data = json.loads(result.calldata)

                required_fields = [
                    "market_score",
                    "revenue_score",
                    "innovation_score",
                    "summary"
                ]

                for field in required_fields:

                    if field not in data:
                        return False

                market = int(
                    data["market_score"]
                )

                revenue = int(
                    data["revenue_score"]
                )

                innovation = int(
                    data["innovation_score"]
                )

                summary = str(
                    data["summary"]
                ).strip()

                if market < 0 or market > 100:
                    return False

                if revenue < 0 or revenue > 100:
                    return False

                if innovation < 0 or innovation > 100:
                    return False

                if len(summary) < 50:
                    return False

                if len(summary) > 300:
                    return False

                average = (
                    market +
                    revenue +
                    innovation
                ) // 3

                if average < 0:
                    return False

                if average > 100:
                    return False

                return True

            except Exception:
                return False

        raw = gl.vm.run_nondet_unsafe(
            leader_fn,
            validator_fn
        )

        data = json.loads(raw)

        market = int(data["market_score"])
        revenue = int(data["revenue_score"])
        innovation = int(data["innovation_score"])

        overall = (
            market +
            revenue +
            innovation
        ) // 3

        startup = Startup(
            id=self.next_id,
            owner=sender,

            category=category,
            title=title,
            description=description,

            market_score=u256(market),
            revenue_score=u256(revenue),
            innovation_score=u256(innovation),

            overall_score=u256(overall),

            ai_summary=data["summary"]
        )

        self.startups.append(startup)

        if sender not in self.users:
            self.users.append(sender)

        self.next_id += u256(1)

    @gl.public.view
    def get_my_startups(self) -> list:

        sender = gl.message.sender_address

        result = []

        for startup in self.startups:

            if startup.owner == sender:

                result.append({
                    "id": int(startup.id),
                    "category": startup.category,
                    "title": startup.title,
                    "overall_score":
                        int(startup.overall_score),
                    "summary":
                        startup.ai_summary
                })

        return result

    @gl.public.view
    def get_leaderboard(self) -> list:

        leaderboard = []

        for startup in self.startups:

            leaderboard.append({
                "id":
                    int(startup.id),

                "owner":
                    str(startup.owner.as_hex),

                "category":
                    startup.category,

                "title":
                    startup.title,

                "overall_score":
                    int(startup.overall_score)
            })

        leaderboard.sort(
            key=lambda x:
            x["overall_score"],
            reverse=True
        )

        return leaderboard[:50]

    @gl.public.view
    def get_category_leaderboard(
        self,
        category: str
    ) -> list:

        leaderboard = []

        for startup in self.startups:

            if startup.category == category:

                leaderboard.append({
                    "id":
                        int(startup.id),

                    "owner":
                        str(startup.owner.as_hex),

                    "category":
                        startup.category,

                    "title":
                        startup.title,

                    "overall_score":
                        int(startup.overall_score)
                })

        leaderboard.sort(
            key=lambda x:
            x["overall_score"],
            reverse=True
        )

        return leaderboard[:50]

    @gl.public.view
    def get_startup(
        self,
        startup_id: u256
    ) -> dict:

        for startup in self.startups:

            if startup.id == startup_id:

                return {
                    "id":
                        int(startup.id),

                    "category":
                        startup.category,

                    "title":
                        startup.title,

                    "description":
                        startup.description,

                    "market_score":
                        int(startup.market_score),

                    "revenue_score":
                        int(startup.revenue_score),

                    "innovation_score":
                        int(startup.innovation_score),

                    "overall_score":
                        int(startup.overall_score),

                    "summary":
                        startup.ai_summary
                }

        raise gl.vm.UserError(
            "startup not found"
        )

    @gl.public.view
    def get_platform_stats(self) -> dict:

        total_score = 0

        for startup in self.startups:

            total_score += int(
                startup.overall_score
            )

        average_score = 0

        if len(self.startups) > 0:

            average_score = (
                total_score //
                len(self.startups)
            )

        return {
            "startups":
                len(self.startups),

            "users":
                len(self.users),

            "average_score":
                average_score
        }