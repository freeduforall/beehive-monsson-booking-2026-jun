/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PackagePricing {
  id: 'monsoon' | 'regular';
  name: string;
  pricePerNight: number;
  extraAdultPrice: number;
  extraChildPrice: number;
  maxOccupancy: number;
  nightsCount: number;
}

export interface BookingState {
  packageType: 'monsoon' | 'regular';
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'complimentary' | 'leisure' | 'adventure';
}

export interface Highlight {
  title: string;
  description: string;
  iconName: string;
}
