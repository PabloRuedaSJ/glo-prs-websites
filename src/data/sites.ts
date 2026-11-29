export interface Site {
	name: string;
	path: string; // internal route, e.g. "/wedding-site/"
}

export const sites: Site[] = [
	{ name: 'Wedding site', path: '/wedding-site/' },
	{ name: 'Psychologist site', path: '/psychologist-site/' },
];
