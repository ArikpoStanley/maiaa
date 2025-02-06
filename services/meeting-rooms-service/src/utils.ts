// Helper function to find all and delete each item
export const findAllAndDelete = async (repository: any) => {
  const items = await repository.find(); // Find all items
  for (const item of items) {
    await repository.remove(item); // Remove each item individually
  }
};
