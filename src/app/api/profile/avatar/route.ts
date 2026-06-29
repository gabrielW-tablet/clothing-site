import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";
import { getAuthOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const IS_SERVERLESS = Boolean(process.env.VERCEL);

export async function POST(req: Request) {
  try {
    const session = await getServerSession(getAuthOptions());
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, and GIF images are allowed" },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "Image must be 5MB or smaller" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let imageUrl: string;

    if (IS_SERVERLESS) {
      if (file.size > 500 * 1024) {
        return NextResponse.json(
          { error: "On the live site, images must be 500KB or smaller" },
          { status: 400 }
        );
      }
      imageUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
    } else {
      const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
      const filename = `${session.user.id}.${ext}`;
      const uploadDir = path.join(process.cwd(), "public", "uploads", "avatars");
      await mkdir(uploadDir, { recursive: true });

      const existing = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { image: true },
      });

      if (existing?.image?.startsWith("/uploads/avatars/")) {
        const imagePath = existing.image.split("?")[0];
        const oldPath = path.join(process.cwd(), "public", imagePath);
        try {
          await unlink(oldPath);
        } catch {
          /* previous file may not exist */
        }
      }

      await writeFile(path.join(uploadDir, filename), buffer);
      imageUrl = `/uploads/avatars/${filename}?v=${Date.now()}`;
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: { image: imageUrl },
      select: {
        id: true,
        email: true,
        name: true,
        image: true,
        phone: true,
        address: true,
        city: true,
        country: true,
        postalCode: true,
        role: true,
        createdAt: true,
      },
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error("Avatar upload error:", error);
    return NextResponse.json({ error: "Failed to upload profile image" }, { status: 500 });
  }
}
