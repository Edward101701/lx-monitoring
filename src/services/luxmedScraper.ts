export function createLuxmedScraper() {
  return {
    async checkAvailability() {
      return {
        found: false,
        count: 0,
        results: [] as Array<{ title: string }> 
      };
    }
  };
}
