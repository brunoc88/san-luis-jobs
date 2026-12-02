type Audit = {
    id:number
    jobInfo: {
        title: string;
        description: string;
        createdAt: Date;
        author: string;
    }
    suspensionInfo: {
        reason: string;
        date: Date;
        by: string;
    }
}