import { withBase } from './url';

export interface Site {
	name: string;
	path: string; // internal route, e.g. "/wedding-site/"
}

export const sites: Site[] = [
	{ name: 'Wedding site', path: withBase('wedding-site/') },
	{ name: 'Psychologist site', path: withBase('psychologist-site/') },
];
