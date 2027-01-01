
"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function ApiDocsPage() {
  return (
    <main className="min-h-screen bg-white p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            API Documentation
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Smart Job Apply - Backend API Reference
          </p>
        </div>

        <SwaggerUI
          url="http://localhost:5000/api/docs/openapi.json"
        />
      </div>
    </main>
  );
}
