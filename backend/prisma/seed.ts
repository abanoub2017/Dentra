import { PrismaClient, Role, Gender, AppointmentStatus } from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';
import 'dotenv/config';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('Seeding Dentra demo data...');

    // 1. Create demo clinic
    const clinic = await prisma.clinic.create({
        data: {
            name: 'Dentra Demo Clinic',
            address: '123 Demo Street, Cairo',
            phone: '+201234567890',
        },
    });

    // 2. Create Doctor
    const hashedPassword = await bcrypt.hash('Demo1234!', 12);

    await prisma.user.create({
        data: {
            clinicId: clinic.id,
            name: 'Dr. Ahmed Hassan',
            email: 'doctor@demo.com',
            password: hashedPassword,
            role: Role.DOCTOR,
        },
    });

    // 3. Create Secretary
    await prisma.user.create({
        data: {
            clinicId: clinic.id,
            name: 'Sara Mohamed',
            email: 'secretary@demo.com',
            password: hashedPassword,
            role: Role.SECRETARY,
        },
    });

    // 4. Create 5 sample patients
    const patientsData = [
        { fullName: 'Youssef Ali', phone: '+201111111111', gender: Gender.MALE },
        { fullName: 'Fatima Ibrahim', phone: '+201222222222', gender: Gender.FEMALE },
        { fullName: 'Omar Khaled', phone: '+201333333333', gender: Gender.MALE },
        { fullName: 'Nour Abdel-Rahman', phone: '+201444444444', gender: Gender.FEMALE },
        { fullName: 'Hassan Mahmoud', phone: '+201555555555', gender: Gender.MALE },
    ];

    for (const data of patientsData) {
        const patient = await prisma.patient.create({
            data: {
                clinicId: clinic.id,
                ...data,
                dateOfBirth: new Date('1990-01-15'),
                medicalNotes: 'No known allergies',
            },
        });

        // Create a visit for each patient
        const visit = await prisma.visit.create({
            data: {
                patientId: patient.id,
                diagnosis: 'Routine checkup',
                treatment: 'Dental cleaning',
                notes: 'Patient in good oral health',
                cost: 500,
                amountPaid: 300,
            },
        });

        // Create an appointment for each patient
        const appointmentDate = new Date();
        appointmentDate.setDate(appointmentDate.getDate() + Math.floor(Math.random() * 14) + 1);

        await prisma.appointment.create({
            data: {
                patientId: patient.id,
                date: appointmentDate,
                startTime: '09:00',
                endTime: '09:30',
                notes: 'Follow-up visit',
                status: AppointmentStatus.SCHEDULED,
            },
        });

        // Create a payment for each patient
        await prisma.payment.create({
            data: {
                patientId: patient.id,
                visitId: visit.id,
                cost: 500,
                amountPaid: 300,
                remaining: 200,
                notes: 'Partial payment',
            },
        });

        // Create portal token for each patient
        await prisma.patientToken.create({
            data: {
                patientId: patient.id,
            },
        });
    }

    console.log('Seed completed successfully!');
    console.log('Demo credentials:');
    console.log('  Doctor: doctor@demo.com / Demo1234!');
    console.log('  Secretary: secretary@demo.com / Demo1234!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
