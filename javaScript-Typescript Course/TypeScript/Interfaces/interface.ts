interface SimpleJob {
    coddingLanguage: string;
    experience: number;
    company: string;
    location: string;
    salary: number;
}

interface Complicatedjob extends SimpleJob {
    hasManyMeetings: boolean;
    reportsTobeCompleted: string[];
    workFromHome: boolean;
}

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

interface Meetingholder {
    meetingMaxLength: number;
    holdMeeting: () => void;
}