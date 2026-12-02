


import { NextRequest, NextResponse } from 'next/server'


export async function POST(request: NextRequest) {

    try {
        const registerData = await request.json();

        
        console.log(`Register Data: `, registerData);

        // logic

        const response = await fetch(
            `${process.env.ISHOP_API}/users/user-signup?emailVerified=true`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(registerData),
            },
        );
        const responseData = await response.json();
        return NextResponse.json(responseData);
    } catch (error) {
        console.log(error);
    }

}
