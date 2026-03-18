import { PrismaClient } from '../generated/prisma/client';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';
dotenv.config();

// Seeding code goes here
const prisma = new PrismaClient()
async function main(){
    const asd = await prisma.$transaction(async tx => {
        const members = await tx.members.findMany()
        for(let i = 0; i<15;i++){
            await tx.payments.create({
                data:{
                    member_id : faker.helpers.arrayElement(members).id,
                    amount : faker.number.int(),
                    paid_at: faker.date.past()
                }
            })
        }
    })
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });