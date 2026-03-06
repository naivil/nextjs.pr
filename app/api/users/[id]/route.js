import { NextResponse } from "next/server";
import UserModel from "@/app/models/users.model.js";
import database from "@/app/configs/database.js";

export const GET = async (_req, { params }) => {
  try {
    await database();
    const { id } = params;
    const data = await UserModel.findById(id);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};

export const PUT = async (req, { params }) => {
  try {
    await database();
    const { id } = params;
    const body = await req.json();
    const data = await UserModel.findOneAndReplace({ _id: id }, body);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};

export const PATCH = async (req, { params }) => {
  try {
    await database();
    const { id } = params;
    const body = await req.json();
    const data = await UserModel.findByIdAndUpdate(id, body, { new: true });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};

export const DELETE = async (_req, { params }) => {
  try {
    await database();
    const { id } = params;
    const data = await UserModel.findByIdAndDelete(id);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};
