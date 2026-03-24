export interface HiBobEmployee {
  id: string;
  firstName?: string;
  surname?: string;
  work?: {
    department?: string;
    site?: string;
    title?: string;
    startDate?: string;
  };
  employment?: {
    startDate?: string;
  };
}

export interface HiBobPeopleSearchResponse {
  employees: HiBobEmployee[];
}
