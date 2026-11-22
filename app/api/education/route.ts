import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json([
        {
            degree: "Master of Science in Data Science",
            institution: "New Jersey Institute of Technology",
            cgpa: 3.813,
            details: "Focused on advanced distributed systems, high-concurrency environments, and scalable data pipeline architectures."
        },
        {
            degree: "Bachelor of Technology in Electronics and Communication",
            institution: "Vellore Institute of Technology",
            cgpa: 8.65,
            details: ""
        }
    ]);
}
