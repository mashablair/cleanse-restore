import { getDayNumber, getPhaseForDay, getProductsForDay, ALL_PRODUCTS, PHASES } from './detox-data';

describe('DetoxData Utilities', () => {
  describe('getPhaseForDay', () => {
    it('should return Activate for days 1-10', () => {
      expect(getPhaseForDay(1).phase).toBe('activate');
      expect(getPhaseForDay(5).phase).toBe('activate');
      expect(getPhaseForDay(10).phase).toBe('activate');
    });

    it('should return Cleanse for days 11-20', () => {
      expect(getPhaseForDay(11).phase).toBe('cleanse');
      expect(getPhaseForDay(15).phase).toBe('cleanse');
      expect(getPhaseForDay(20).phase).toBe('cleanse');
    });

    it('should return Renew for days 21-30', () => {
      expect(getPhaseForDay(21).phase).toBe('renew');
      expect(getPhaseForDay(25).phase).toBe('renew');
      expect(getPhaseForDay(30).phase).toBe('renew');
    });
  });

  describe('getDayNumber', () => {
    it('should return 1 for today as start date', () => {
      const today = new Date().toISOString().split('T')[0];
      expect(getDayNumber(today)).toBe(1);
    });

    it('should return correct day for past start date', () => {
      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
      const startDate = threeDaysAgo.toISOString().split('T')[0];
      expect(getDayNumber(startDate)).toBe(4);
    });

    it('should clamp to 30 max', () => {
      const longAgo = new Date();
      longAgo.setDate(longAgo.getDate() - 100);
      const startDate = longAgo.toISOString().split('T')[0];
      expect(getDayNumber(startDate)).toBe(30);
    });

    it('should return 1 for future start dates', () => {
      const future = new Date();
      future.setDate(future.getDate() + 5);
      const startDate = future.toISOString().split('T')[0];
      expect(getDayNumber(startDate)).toBe(1);
    });
  });

  describe('getProductsForDay', () => {
    const allIds = ALL_PRODUCTS.map(p => p.id);

    it('should return products for phase 1 activate', () => {
      const products = getProductsForDay(5, allIds);
      expect(products.length).toBeGreaterThan(0);
      // GX Assist should NOT be in activate (it's cleanse-only)
      expect(products.find(p => p.id === 'gx-assist')).toBeUndefined();
      // PB Restore should NOT be in activate (it's renew-only)
      expect(products.find(p => p.id === 'pb-restore')).toBeUndefined();
    });

    it('should include GX Assist in phase 2 cleanse', () => {
      const products = getProductsForDay(15, allIds);
      expect(products.find(p => p.id === 'gx-assist')).toBeDefined();
    });

    it('should include PB Restore in phase 3 renew', () => {
      const products = getProductsForDay(25, allIds);
      expect(products.find(p => p.id === 'pb-restore')).toBeDefined();
    });

    it('should only return selected products', () => {
      const selected = ['lemon-oil', 'terrazyme'];
      const products = getProductsForDay(5, selected);
      expect(products.every(p => selected.includes(p.id))).toBeTrue();
    });
  });

  describe('PHASES constant', () => {
    it('should have 3 phases', () => {
      expect(PHASES.length).toBe(3);
    });

    it('should cover all 30 days', () => {
      expect(PHASES[0].startDay).toBe(1);
      expect(PHASES[0].endDay).toBe(10);
      expect(PHASES[1].startDay).toBe(11);
      expect(PHASES[1].endDay).toBe(20);
      expect(PHASES[2].startDay).toBe(21);
      expect(PHASES[2].endDay).toBe(30);
    });
  });

  describe('ALL_PRODUCTS constant', () => {
    it('should have 9 products', () => {
      expect(ALL_PRODUCTS.length).toBe(9);
    });

    it('should have unique IDs', () => {
      const ids = ALL_PRODUCTS.map(p => p.id);
      const unique = new Set(ids);
      expect(unique.size).toBe(ids.length);
    });

    it('each product should have required fields', () => {
      ALL_PRODUCTS.forEach(p => {
        expect(p.id).toBeTruthy();
        expect(p.name).toBeTruthy();
        expect(p.timeOfDay).toBeTruthy();
        expect(p.description).toBeTruthy();
        expect(['morning', 'midday', 'evening']).toContain(p.timeOfDay);
      });
    });
  });
});
