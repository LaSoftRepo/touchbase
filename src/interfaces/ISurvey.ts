export type TStatuses =
	| 'In progress'
	| 'Completed'
	| 'Draft'
	| 'Archived';

export interface ISurvey {
	_id: string;
	name: string;
    description: string;
	status: TStatuses;
	invited: number;
	completed: number;
	is_red_flag: boolean;
    created_at: Date | null;
}

export type SurveyData = {
	name: string;
	description: string;
	questions: IQuestion[];
};

export interface IQuestion {
	id: number;
	text: string;
	order: number;
	positive: string;
	negative: string;
	default?: boolean;
	onEdit?: boolean;
}
