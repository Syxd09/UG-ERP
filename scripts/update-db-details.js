const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Connecting to live Supabase DB...");
  const company = await prisma.company.findFirst();

  if (!company) {
    console.error("No company record found in DB!");
    return;
  }

  const updatedCompany = await prisma.company.update({
    where: { id: company.id },
    data: {
      name: "Ultimate Graphics",
      legalName: "Ultimate Graphics Signage & Fabrication",
      tagline: "Signage • Printing • Branding • Fabrication • Billboards • LED Displays",
      address: "GROUND FLOOR NO.150/1 ANJANAPURA MAIN ROAD JP NAGAR 9TH PHASE",
      city: "Bengaluru",
      pincode: "560108",
      state: "Karnataka",
      stateCode: "29",
      phone: "+918050093019",
      email: "ultimategraphics74@gmail.com",
      gstin: "29GHPPS9111C1ZW",
      pan: "GSPPS9111C",
      logoUrl: "/logos/bill-lockup-logo.png",
      symbolLogoUrl: "/logos/symbol-logo.png",
    },
  });
  console.log("Updated Company:", updatedCompany.name, updatedCompany.address, updatedCompany.gstin, updatedCompany.pan);

  const bank = await prisma.bankAccount.findFirst({ where: { companyId: company.id } });
  if (bank) {
    const updatedBank = await prisma.bankAccount.update({
      where: { id: bank.id },
      data: {
        accountHolder: "Ultimate Graphics",
        bankName: "HDFC Bank Ltd",
        accountNumber: "50200120475301",
        ifsc: "HDFC0011332",
        branch: "JP NAGAR 9th PHASE BRANCH",
      },
    });
    console.log("Updated Bank:", updatedBank.accountNumber, updatedBank.ifsc, updatedBank.branch);
  } else {
    const newBank = await prisma.bankAccount.create({
      data: {
        companyId: company.id,
        accountHolder: "Ultimate Graphics",
        bankName: "HDFC Bank Ltd",
        accountNumber: "50200120475301",
        ifsc: "HDFC0011332",
        branch: "JP NAGAR 9th PHASE BRANCH",
        isDefault: true,
      },
    });
    console.log("Created Bank:", newBank.accountNumber);
  }

  const upi = await prisma.upiDetail.findFirst({ where: { companyId: company.id } });
  if (upi) {
    const updatedUpi = await prisma.upiDetail.update({
      where: { id: upi.id },
      data: {
        upiId: "8050093019@hdfc",
        payeeName: "Ultimate Graphics",
      },
    });
    console.log("Updated UPI:", updatedUpi.upiId);
  } else {
    const newUpi = await prisma.upiDetail.create({
      data: {
        companyId: company.id,
        upiId: "8050093019@hdfc",
        payeeName: "Ultimate Graphics",
        isDefault: true,
      },
    });
    console.log("Created UPI:", newUpi.upiId);
  }

  console.log("DATABASE UPDATE COMPLETE!");
}

main()
  .catch((e) => {
    console.error("Migration failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
