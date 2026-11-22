// Basic OpenAPI Specification for Swagger UI
export const Spec = {
    openapi: "3.0.0",
    info: {
        title: "Portfolio API",
        version: "1.0.0",
        description: "API Endpoints serving portfolio content."
    },
    servers: [
        { url: "/api", description: "Local API Route" }
    ],
    paths: {
        "/education": {
            get: {
                summary: "Get Education Data",
                responses: {
                    "200": {
                        description: "Success",
                        content: {
                            "application/json": {
                                schema: { type: "array", items: { type: "object" } }
                            }
                        }
                    }
                }
            }
        },
        "/experience": {
            get: {
                summary: "Get Work Experience",
                responses: {
                    "200": {
                        description: "Success",
                        content: {
                            "application/json": {
                                schema: { type: "array", items: { type: "object" } }
                            }
                        }
                    }
                }
            }
        },
        "/skills": {
            get: {
                summary: "Get Skills list",
                responses: {
                    "200": {
                        description: "Success",
                        content: {
                            "application/json": {
                                schema: { type: "object" }
                            }
                        }
                    }
                }
            }
        }
    }
};
