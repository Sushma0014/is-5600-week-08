describe("Sample Test", () => {
  it("adds numbers", () => {
    expect(2 + 2).toBe(4);
  });
});
afterAll(async () => {
  await new Promise(resolve => setTimeout(resolve, 100));
});
