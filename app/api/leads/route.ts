import { NextResponse } from "next/server";
import { saveLead, type LeadAudience, type LeadIntent } from "@/lib/leads";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Envie um formulário válido." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Envie um formulário válido." }, { status: 400 });
  }

  const values = body as Record<string, unknown>;
  const name = readText(values.name, 120);
  const email = readText(values.email, 254).toLowerCase();
  const phone = readText(values.phone, 32);
  const company = readText(values.company, 160) || null;
  const audience = values.audience;
  const selectedPlan = readText(values.selectedPlan, 32) || null;
  const intent = values.intent;
  const consent = values.consent === true;
  const digits = phone.replace(/\D/g, "");

  if (!name || name.length < 2) {
    return NextResponse.json({ message: "Informe seu nome completo." }, { status: 400 });
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json({ message: "Confira o formato do seu e-mail." }, { status: 400 });
  }

  if (digits.length < 8 || digits.length > 15) {
    return NextResponse.json({ message: "Informe um telefone ou WhatsApp válido." }, { status: 400 });
  }

  if (audience !== "organizer" && audience !== "arena") {
    return NextResponse.json({ message: "Escolha se você organiza jogos ou representa uma arena." }, { status: 400 });
  }

  if (selectedPlan && !["starter", "pro", "arena"].includes(selectedPlan)) {
    return NextResponse.json({ message: "O plano selecionado não é válido." }, { status: 400 });
  }

  if (intent !== "trial" && intent !== "guide") {
    return NextResponse.json({ message: "Escolha uma opção para continuar." }, { status: 400 });
  }

  if (!consent) {
    return NextResponse.json(
      { message: "Precisamos da sua autorização para usar os dados enviados neste contato." },
      { status: 400 },
    );
  }

  try {
    const created = await saveLead({
      name,
      email,
      phone,
      company,
      audience: audience as LeadAudience,
      selectedPlan,
      intent: intent as LeadIntent,
    });

    if (!created) {
      return NextResponse.json(
        { message: "Este e-mail já está cadastrado. O guia fica disponível apenas para novos cadastros." },
        { status: 409 },
      );
    }
  } catch (error) {
    if (error instanceof Error && error.message === "DATABASE_URL is not configured") {
      return NextResponse.json(
        { message: "O cadastro ainda não está configurado. Tente novamente mais tarde." },
        { status: 503 },
      );
    }

    console.error("Could not save marketing lead.", error);
    return NextResponse.json(
      { message: "Não foi possível concluir seu cadastro agora. Tente novamente." },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: "Cadastro recebido com sucesso." }, { status: 201 });
}
