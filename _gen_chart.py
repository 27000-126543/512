import codecs
f=codecs.open("src/hooks/useChartData.ts","w","utf-8")
f.write("import { useMemo } from 'react'\n")
f.write('\n')
f.write('export interface LineChartDataPoint { name: string; value: number; time?: string; [key: string]: string | number | undefined }\n')
f.write('export interface BarChartDataPoint { name: string; value: number }\n')
f.write('export interface PieChartDataPoint { name: string; value: number; color?: string }\n')
f.write("export type TimeRange = '24h' | '7d' | '30d' | '1y'\n")
