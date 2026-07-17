export type LessonTargetType = 'student' | 'group';

export interface Lesson {
    id: string;
    studentId: string;
    date: string;
    startTime: string;
    endTime: string;
    cost: number;
    isPaid: boolean;
    isRepeat: boolean;
    baseLessonId: string | null;
    repeatEndDate: string | null;
    hasRealEndTime: boolean;
    realEndTime: string | null;
    note: string | null;
    paidByOwl: boolean | null;
    targetType?: LessonTargetType;
    targetId?: string;
}

export interface Student {
    id: string;
    name: string;
    phone: string | null;
    subject: string;
    communication: string;
    platform: string;
    cost: number;
    isActive: boolean;
    from: string;
    color: string;
    hasParent: boolean;
    parentName: string | null;
    parentPhone: string | null;
    parentCommunication: string | null;
    paidByStudent: boolean;
    isStopped: boolean;
    stopDate: string | null;
    note: string | null;
}

export interface Slot {
    id: string;
    date: string;
    startTime: string;
    endTime: string;
    isRepeat: boolean;
    baseSlotId: string | null;
    repeatEndDate: string | null;
    hasRealEndTime: boolean;
    realEndTime: string | null;
}

export interface TimeBlock {
    date: string;
    startTime: string;
    endTime: string;
}

export interface WaitingBlock {
    id: string;
    studentId: string;
    date: string;
    note: string;
}

export interface SelectOptionWithIcon {
    value: string;
    text: string;
    icon: string;
}

export interface SelectOption {
    value: string;
    text: string;
}

export type FilterValue = string | boolean | null;

export interface FilterOption {
    value: FilterValue;
    text: string;
}

export interface SelectedFilter {
    communication: string;
    isPaid: boolean | null;
    paidByOwl: boolean | null;
    hasNextLesson: boolean | null;
};

export interface Collection {
    id: string;
    name: string;
    userId: string;
    createAt: Date;
    guests: string[];
}

export interface UserInfo {
    id: string;
    currentCollection: string | null;
    email: string | null;
}

export interface Group {
    id: string;
    name: string;
    students: string[];
}

export interface StudentCard {
    student: Student;

    prevLesson: Lesson | null;
    nextLesson: Lesson | null;

    unpaidLessons: number;
    unpaidOwlLessons: number;
}