import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Business } from '../../businesses/entities/business.entity';
import { Staff } from '../../staff/entities/staff.entity';
import { Service } from '../../services/entities/service.entity';
import { Customer } from '@/customer/entities/customer.entity';
import { AppointmentSource } from '../types/appointment-source.enum';
import { AppointmentStatus } from '../types/appointment-status.enum';
import { Reminder } from '@/reminder/entities/reminder.entity';


@Entity('appointments')
export class Appointment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    businessId: string;

    @Column({ type: 'uuid' })
    customerId: string;

    @Column({ type: 'uuid' })
    staffId: string;

    @Column({ type: 'uuid' })
    serviceId: string;

    @ManyToOne(() => Business, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'businessId' })
    business: Business;

    @ManyToOne(() => Customer, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'customerId' })
    customer: Customer;

    @ManyToOne(() => Staff, (staff) => staff.appointments, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'staffId' })
    staff: Staff;

    @ManyToOne(() => Service, (service) => service.appointments, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'serviceId' })
    service: Service;

    @Column({
        type: 'enum',
        enum: AppointmentStatus,
        default: AppointmentStatus.PENDING,
    })
    status: AppointmentStatus;

    @Column({
        type: 'enum',
        enum: AppointmentSource,
        default: AppointmentSource.WEB,
    })
    source: AppointmentSource;

    @Column({ type: 'timestamptz' })
    startAt: Date;

    @Column({ type: 'timestamptz' })
    endAt: Date;

    @Column({ type: 'text', nullable: true })
    note?: string;

    @Column({
        type: 'decimal',
        precision: 12,
        scale: 2,
        transformer: {
            to: (value: number) => value,
            from: (value: string) => parseFloat(value),
        },
    })
    totalPrice: number;

    @CreateDateColumn({ type: 'timestamptz' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updatedAt: Date;



    @OneToMany(() => Reminder, (reminder) => reminder.appointment)
    reminders: Reminder[];

    @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', select: false })
    deletedAt: Date;
}
