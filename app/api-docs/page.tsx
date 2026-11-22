"use client";

import dynamic from "next/dynamic";
import "swagger-ui-react/swagger-ui.css";
import { Spec } from "@/lib/swaggerSpec";

// Dynamically import swagger-ui-react explicitly preventing SSR to avoid document not defined errors
const SwaggerUI = dynamic(() => import("swagger-ui-react"), { ssr: false });

export default function ApiDocs() {
    return (
        <div className="h-full w-full bg-white text-black overflow-y-auto font-sans p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold mb-2">API Documentation Setup</h1>
                <p className="text-gray-600 mb-8 border-b pb-4">
                    This secure local endpoint exposes the raw JSON structures that power the Portfolio frontend.
                </p>

                {/* Render Swagger UI safely on Client */}
                <div className="shadow-lg border rounded-lg bg-gray-50 overflow-hidden">
                    <SwaggerUI spec={Spec} />
                </div>
            </div>
        </div>
    );
}
