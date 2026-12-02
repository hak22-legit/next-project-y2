


import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server'
import React from 'react'

export async function POST(request: NextRequest) {

    try {
        const loginData = await request.json();
        console.log(`Register Data: `, loginData);

        // logic

        const response = await fetch(
            `${process.env.ISHOP_API}/auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(loginData),
            },
        );
        const responseData = await response.json();

        // add refreshToken into cookie (browser) 
        const cookieData = cookies()
        const cookieName= 'refresh_hakshop_token';
        const cookieValue= responseData?.refreshToken;

        (await cookieData).set(cookieName, cookieValue)


        return NextResponse.json(responseData);
    } catch (error) {
        console.log(error);
    }

}
