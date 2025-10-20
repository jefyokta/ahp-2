export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};

export type Priority = {
    id: number
    name: string
    type: "criteria" | "subcriteria"
    weight: number
    parent_id: number | null
}


export type Worker = {
    id:number,
    name:string,
    competence:number,
    profesionalism:number,
    service:number

}

export type Workers = Worker[]
