import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import AppColors from '../theme/AppColors';
import {LineChart} from 'react-native-chart-kit';

const ChartComponent = () => {
  // Sales and returns data
  const salesData = [
    {value: 30000, label: 'Jan'},
    {value: 45000, label: 'Feb'},
    {value: 28000, label: 'Mar'},
    {value: 55000, label: 'Apr'},
    {value: 42000, label: 'May'},
    {value: 51000, label: 'Jun'},
  ];

  const returnsData = [
    {value: 15000, label: 'Jan'},
    {value: 20000, label: 'Feb'},
    {value: 18000, label: 'Mar'},
    {value: 25000, label: 'Apr'},
    {value: 22000, label: 'May'},
    {value: 20000, label: 'Jun'},
  ];

  const labels = salesData.map(item => item.label);
  const salesValues = salesData.map(item => item.value / 1000);
  const returnsValues = returnsData.map(item => item.value / 1000);

  return (
    <View style={styles.container}>
      <LineChart
        data={{
          labels: labels,
          datasets: [
            {
              data: salesValues,
              color: () => AppColors.red,
              strokeWidth: 2,
            },
            {
              data: returnsValues,
              color: () => AppColors.lightRed,
              strokeWidth: 2,
            },
          ],
        }}
        width={Dimensions.get('window').width - 30}
        height={220}
        yAxisLabel="$"
        yAxisSuffix="k"
        yAxisInterval={1}
        chartConfig={{
          backgroundColor: AppColors.white,
          backgroundGradientFrom: AppColors.white,
          backgroundGradientTo: AppColors.white,
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(255, 255, 0, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '6',
            // strokeWidth: '2',
            stroke: '#ffa726',
          },
        }}
        bezier
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.white,
  },
  chart: {
    // marginVertical: 8,
    borderRadius: 10,
  },
});

export default ChartComponent;
