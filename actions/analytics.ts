'use server';

export async function getAnalytics() {
  await new Promise(resolve => setTimeout(resolve, 3000));
  return [
    {
      id: 1,
      title: 'Analytics 1',
      description: 'This is the first analytics',
    },
    {
      id: 2,
      title: 'Analytics 2',
      description: 'This is the second analytics',
    },
  ];
}
