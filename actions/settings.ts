'use server';

export async function getSettings() {
  await new Promise(resolve => setTimeout(resolve, 3000));
  return [
    {
      id: 1,
      title: 'Settings 1',
      description: 'This is the first settings',
    },
    {
      id: 2,
      title: 'Settings 2',
      description: 'This is the second settings',
    },
  ];
}
