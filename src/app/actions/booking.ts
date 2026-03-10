'use server';

import prisma from '@/lib/prisma';
import { AppointmentStatus } from '@prisma/client';
import { z } from 'zod';

const bookingSchema = z.object({
    service: z.string(),
    date: z.string(),
    time: z.string(),
    full_name: z.string(),
    email: z.string().email(),
    phone: z.string(),
    notes: z.string().optional(),
});

export async function createAppointment(formData: any) {
    const validated = bookingSchema.parse(formData);

    try {
        // 1. Get or create service
        const service = await prisma.service.findUnique({
            where: { name: validated.service },
        });

        if (!service) {
            throw new Error(`Service ${validated.service} not found`);
        }

        // 2. Get or create patient (simplified)
        const patient = await prisma.patient.upsert({
            where: { email: validated.email },
            update: {
                fullName: validated.full_name,
                phone: validated.phone,
            },
            create: {
                fullName: validated.full_name,
                email: validated.email,
                phone: validated.phone,
            },
        });

        // 3. Create appointment
        const appointment = await prisma.appointment.create({
            data: {
                patientId: patient.id,
                serviceId: service.id,
                appointmentDate: new Date(validated.date),
                appointmentTime: validated.time,
                notes: validated.notes,
                status: AppointmentStatus.PENDING,
            },
        });

        return { success: true, appointmentId: appointment.id };
    } catch (error) {
        console.error('Error creating appointment:', error);
        return { success: false, error: 'Failed to create appointment' };
    }
}
