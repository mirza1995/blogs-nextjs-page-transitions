export async function getReports() {
  await new Promise(resolve => setTimeout(resolve, 3000));
  return [
    {
      id: 1,
      title: 'Report 1',
      description: 'This is the first report',
    },
    {
      id: 2,
      title: 'Report 2',
      description: 'This is the second report',
    },
    {
      id: 3,
      title: 'Report 3',
      description: 'This is the third report',
    },
  ];
}
