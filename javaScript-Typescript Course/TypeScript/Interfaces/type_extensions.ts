import { type } from "os";

type SimpleJob = {
    coddingLanguage: string;
    experience: number;
    company: string;
    location: string;
    salary: number;
};

// type Intersection
type Complicatedjob = SimpleJob & {
    hasManyMeetings: boolean;
    reportsTobeCompleted: string[];
    workFromHome: boolean;
};

type QAJob = {
    scriptingLanguage: string;
    hasAutomatedTests: boolean;
}

let simpleJob: SimpleJob = {
    coddingLanguage: "TypeScript",
    experience: 3,
    company: "Microsoft",
    location: "Redmond",
    salary: 100000,
};

let complicatedJob: Complicatedjob = {
    coddingLanguage: "TypeScript",
    experience: 3,
    company: "Microsoft",
    location: "Redmond",
    salary: 100000,
    hasManyMeetings: true,
    reportsTobeCompleted: ["Report 1", "Report 2"],
    workFromHome: false,
};

let qaJob: QAJob = {
    scriptingLanguage: "JavaScript",
    hasAutomatedTests: true,
}

type MeetingHolder = {
    meetingMaxLength: number;
    holdMeeting: () => void;
};

class ProjectManager implements MeetingHolder {

    meetingMaxLength: number;

    constructor(meetingMaxLength: number) {
        this.meetingMaxLength = meetingMaxLength;
    }

    holdMeeting(): void {
        console.log(`Holding a meeting that lasts ${this.meetingMaxLength} minutes.`);
    }
}