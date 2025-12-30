export function useAnalytics() {
  const track = (event: string, payload?: Record<string, unknown>) => {
    // placeholder for future analytics integration
    void event;
    void payload;
  };
  return { track };
}
