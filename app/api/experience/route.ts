import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json([
        {
            company: "TikTok",
            role: "Software Engineer, Payment Compliance",
            duration: "Sep 2025 - Present",
            highlights: [
                "Engineered a high-availability Go-based real-time service.",
                "Developed a desensitization microservice using KMS encryption."
            ]
        },
        {
            company: "Mouser Electronics",
            role: "Software Developer II",
            duration: "Jul 2023 - Sep 2025",
            highlights: [
                "Built a .NET Core 8 Web API.",
                "Led a Front-End team to build React micro frontends.",
                "Developed a C# Surcharge Engine Library that saved $250K per day."
            ]
        },
        {
            company: "Amazon",
            role: "Software Development Engineer",
            duration: "Sep 2022 - Dec 2022",
            highlights: [
                "Implemented Java Spring Boot REST APIs.",
                "Automated test account updates using React."
            ]
        },
        {
            company: "Mouser Electronics",
            role: "Web Development Intern",
            duration: "Jun 2022 - Aug 2022",
            highlights: [
                "Automated tasks using UiPath and Python scripts."
            ]
        }
    ]);
}
