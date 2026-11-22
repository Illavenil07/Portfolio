import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        developer: "Illavenil Prabhakaran",
        skills: {
            "Web Technologies": ["Go", "C#", "Python", "Java", "TypeScript"],
            "Backend Frameworks": [".NET Core 8", "Spring Boot"],
            "UI Frameworks": ["React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
            "Data Processing": ["SQL Server", "Cosmos DB", "Kafka"],
            "Cloud & Infrastructure": ["AWS", "Azure"]
        }
    });
}
