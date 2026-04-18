import { Appointment } from '@/appointments/entities/appointment.entity';
import { Business } from '@/businesses/entities/business.entity';
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    Unique,
    UpdateDateColumn,
} from 'typeorm';

@Entity('customers')
@Unique('UQ_customers_business_phone', ['businessId', 'phone'])
export class Customer {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    businessId: string;

    @Column({ type: 'varchar', length: 120 })
    fullName: string;

    @Column({ type: 'varchar', length: 30 })
    phone: string;

    @Column({ type: 'varchar', length: 150, nullable: true })
    email?: string;

    @ManyToOne(() => Business, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'businessId' })
    business: Business;

    @CreateDateColumn({ type: 'timestamptz' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updatedAt: Date;

    @OneToMany(() => Appointment, (appointment) => appointment.customer)
    appointments: Appointment[];

    @DeleteDateColumn({ type: 'timestamptz', nullable: true, select: false })
    deletedAt?: Date;
}
