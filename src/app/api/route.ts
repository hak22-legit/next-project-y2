


// support with HTTP method
// GET, POST, PUT, PATCH, DELETE, UPDATE, OPTION, HEADER

import { NextResponse } from "next/server"


// NextResponse, NextRequest

export function GET() {
    const person = {
        "name": "habibi",
        "age": 18,
        "dob": "11-11-2007"
    }

    return NextResponse.json(person);
}