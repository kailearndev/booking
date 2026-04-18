import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { Appointment } from '../../appointments/entities/appointment.entity';
import { ReminderChannel } from '../types/reminder-channel.enum';
import { ReminderStatus } from '../types/reminder-status.enum';


@Entity('reminders')
export class Reminder {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    appointmentId: string;

    @ManyToOne(() => Appointment, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'appointmentId' })
    appointment: Appointment;

    @Column({
        type: 'enum',
        enum: ReminderChannel,
        default: ReminderChannel.MANUAL,
    })
    channel: ReminderChannel;

    @Column({ type: 'timestamptz' })
    sendAt: Date;

    @Column({ type: 'timestamptz', nullable: true })
    sentAt?: Date;

    @Column({
        type: 'enum',
        enum: ReminderStatus,
        default: ReminderStatus.PENDING,
    })
    status: ReminderStatus;

    @Column({ type: 'text', nullable: true })
    message?: string;

    @CreateDateColumn({ type: 'timestamptz' })
    createdAt: Date;
}
