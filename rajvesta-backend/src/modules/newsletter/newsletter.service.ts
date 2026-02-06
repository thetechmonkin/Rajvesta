import prisma from "../../config/db";

export interface SubscribeInput {
  email: string;
}

export const subscribe = async (data: SubscribeInput) => {
  // Check if already subscribed
  const existing = await prisma.newsletter.findUnique({
    where: { email: data.email },
  });

  if (existing) {
    throw new Error("This email is already subscribed");
  }

  return await prisma.newsletter.create({
    data: {
      email: data.email,
    },
  });
};

export const getSubscribers = async () => {
  return await prisma.newsletter.findMany({
    orderBy: { createdAt: "desc" },
  });
};

export const unsubscribe = async (id: string) => {
  return await prisma.newsletter.delete({
    where: { id },
  });
};
