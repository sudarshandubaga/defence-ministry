export interface StatCard {
  label: string;
  value: string;
  icon: string;
  color: string;
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'Notification' | 'Ongoing' | 'Update';
}

export interface SelectionStep {
  id: number;
  title: string;
  description: string;
}

export interface JobOpening {
  id: string;
  title: string;
  category: string;
  lastDate: string;
  link: string;
}
