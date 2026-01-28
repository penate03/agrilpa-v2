import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const productId = searchParams.get("id")

        if (!productId) {
            return NextResponse.json({ error: "Product ID is required" }, { status: 400 })
        }

        const cookieStore = await cookies()
        const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
            cookies: {
                getAll() {
                    return cookieStore.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
                },
            },
        })

        const { data, error } = await supabase
            .from("user_products")
            .select("*")
            .eq("id", productId)
            .single()

        if (error) {
            console.error("[v0] Database error fetching product:", error)
            return NextResponse.json({ error: "Database error" }, { status: 500 })
        }

        if (!data) {
            console.log("[v0] Product not found for ID:", productId)
            return NextResponse.json({ error: "Product not found" }, { status: 404 })
        }

        return NextResponse.json({ product: data }, { status: 200 })
    } catch (error) {
        console.error("[v0] API error:", error)
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
