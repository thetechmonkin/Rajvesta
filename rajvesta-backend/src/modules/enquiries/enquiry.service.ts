import prisma from "../../config/db";

export interface CreateEnquiryInput {
  name: string;
  phone: string;
  email?: string | null;
  message?: string | null;
  numberOfPersons?: number;
  expectedTravelDate?: Date;
  packageId?: string | null;
}

export const createEnquiry = async (data: CreateEnquiryInput) => {
  return await prisma.enquiry.create({
    data: {
      name: data.name,
      email: data.email || null,
      phone: data.phone,
      message: data.message || null,
      numberOfPersons: data.numberOfPersons || null,
      expectedTravelDate: data.expectedTravelDate || null,
      packageId: data.packageId || null,
    },
  });
};

export const getEnquiries = async () => {
  return await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
};

export const getEnquiryById = async (id: string) => {
  return await prisma.enquiry.findUnique({
    where: { id },
  });
};

export const updateEnquiry = async (id: string, data: Partial<CreateEnquiryInput>) => {
  return await prisma.enquiry.update({
    where: { id },
    data,
  });
};

export const deleteEnquiry = async (id: string) => {
  return await prisma.enquiry.delete({
    where: { id },
  });
};
