import { PieChart, Pie, Tooltip, Legend } from 'recharts';

const RatingChart = ({ reviews }) => {
  const data = [1,2,3,4,5].map(r => ({ name: `${r} Stars`, value: reviews.filter(rev => rev.rating === r).length }));

  return (
    <PieChart width={400} height={400}>
      <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label />
      <Tooltip />
      <Legend />
    </PieChart>
  );
};

export default RatingChart;