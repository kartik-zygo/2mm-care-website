import type { Brand } from './types';

export const brands: Brand[] = [
  {
    id: 'amkon',
    name: 'AMKON',
    color: '#0057FF',
    type: 'product',
    description:
      'Our flagship product line - kitchen chimneys, gas hobs, induction cooktops, Smart TVs and digital signage displays, manufactured by AMK Industries Pvt Ltd.',
  },
  {
    id: 'samsung',
    name: 'Samsung',
    color: '#1428A0',
    type: 'service',
    description: 'Sales, service, spares and AMC support for Samsung consumer electronics & appliances.',
  },
  {
    id: 'lg',
    name: 'LG',
    color: '#A50034',
    type: 'service',
    description: 'Sales, service, spares and AMC support for LG consumer electronics & appliances.',
  },
  {
    id: 'sony',
    name: 'Sony',
    color: '#000000',
    type: 'service',
    description: 'Sales, service, spares and AMC support for Sony televisions & audio products.',
  },
  {
    id: 'haier',
    name: 'Haier',
    color: '#003DA5',
    type: 'service',
    description: 'Sales, service, spares and AMC support for Haier appliances.',
  },
  {
    id: 'panasonic',
    name: 'Panasonic',
    color: '#0032A0',
    type: 'service',
    description: 'Sales, service, spares and AMC support for Panasonic electronics & appliances.',
  },
  {
    id: 'daikin',
    name: 'Daikin',
    color: '#005EB8',
    type: 'service',
    description: 'Sales, service, spares and AMC support for Daikin air conditioners.',
  },
  {
    id: 'voltas',
    name: 'Voltas',
    color: '#CC0000',
    type: 'service',
    description: 'Sales, service, spares and AMC support for Voltas air conditioners & coolers.',
  },
  {
    id: 'blue-star',
    name: 'Blue Star',
    color: '#004C97',
    type: 'service',
    description: 'Sales, service, spares and AMC support for Blue Star air conditioning systems.',
  },
];

export const getProductBrands = () => brands.filter((b) => b.type === 'product');
export const getServiceBrands = () => brands.filter((b) => b.type === 'service');
