// Anonymized copy: name, links and photo are placeholders.
import { withBase } from '../../../data/url';

export const base = withBase('psychologist-site/');

export const site = {
	name: 'Nombre Apellido',
	title: 'Lorem ipsum - Nombre Apellido',
	description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	city: 'Ciudad',
	year: 2021,
};

export const nav = [
	{ label: 'Inicio', href: base },
	{ label: 'Precios', href: `${base}precios/` },
	{ label: 'Contacto', href: `${base}contacto/` },
];

export const colors = {
	purple: '#BD71CF',
	pink: '#FB68A2',
};
