import type { SimulationMetadata } from '@/core/simulation/types';
import type { Locale } from './dict';

const vi: Record<string, Partial<SimulationMetadata>> = {
  'physics.projectile': {
    name: 'Chuyển động ném xiên',
    description: 'Tính tầm xa, độ cao cực đại và thời gian bay từ vận tốc đầu, góc ném và gia tốc trọng trường.',
    assumptions: [
      'Bỏ qua lực cản không khí.',
      'Gia tốc trọng trường không đổi và hướng thẳng xuống.',
      'Điểm ném và điểm rơi cùng độ cao (y = 0).',
      'Vật là chất điểm, không xoáy và không có lực nâng.',
    ],
    limitations: [
      'Không chính xác khi lực cản đáng kể ở tốc độ cao hoặc tầm xa.',
      'Không mô tả gió, địa hình hay va chạm không đàn hồi.',
    ],
    safetyNotes: ['Mô hình toán học dùng để học. Không dùng để ngắm bắn vật thật.'],
  },
  'chemistry.acid-base.co2': {
    name: 'CO₂ từ phản ứng axit và bazơ',
    description: 'Ước tính lượng CO₂ khi axit phản ứng với muối cacbonat hoặc bazơ, ví dụ nước chanh và muối nở.',
    assumptions: [
      'Mô hình gần đúng về hình học và tỉ lượng để học, không mô phỏng hóa học lượng tử.',
      'Nhiệt độ và áp suất không đổi.',
      'Phản ứng xảy ra hoàn toàn trong các điều kiện này.',
    ],
    limitations: ['Bỏ qua độ tan, tốc độ và phản ứng phụ.', 'Giá trị gần đúng chỉ dùng để minh họa.'],
  },
  'biology.co2-o2': {
    name: 'Cân bằng CO₂ và O₂',
    description:
      'Khảo sát quang hợp và hô hấp theo ánh sáng, CO₂, nước và diện tích lá. Mô hình đơn giản hóa để học.',
    assumptions: [
      'Tốc độ quang hợp tăng gần tỉ lệ với ánh sáng, CO₂, nước và diện tích lá cho đến vùng tối ưu.',
      'Hô hấp có tốc độ cơ sở tăng theo nhiệt độ, ở đây giữ cố định.',
      'Tốc độ ròng bằng tốc độ quang hợp trừ tốc độ hô hấp.',
      'Khối lượng và tỉ lượng là gần đúng, tốc độ dùng đơn vị tương đối.',
      'Ban đêm hoặc khi rất ít sáng, hô hấp chiếm ưu thế và tốc độ ròng âm.',
    ],
    limitations: [
      'Không mô phỏng nhiệt độ, động học enzym, ức chế quang hợp, độ ẩm hay độ dẫn khí khổng.',
      'Bỏ qua khác biệt về loài, tuổi lá và giới hạn dinh dưỡng.',
      'Đây là ước lượng đơn giản. Tốc độ thực phụ thuộc nhiều yếu tố tương tác.',
    ],
    safetyNotes: ['Mô hình giáo dục chưa được kiểm định cho cây trồng. Không dùng để quyết định canh tác.'],
  },
  'mathematics.fractions-compare': {
    name: 'So sánh phân số',
    description: 'Dùng nhân chéo và quy đồng mẫu số để so sánh hai phân số.',
    assumptions: [
      'Mẫu số là số nguyên khác 0.',
      'Phân số biểu diễn số hữu tỉ dưới dạng rút gọn hoặc thập phân để học.',
    ],
    limitations: ['Tử số và mẫu số phải là số nguyên.', 'Không tự động rút gọn phân số.'],
  },
};
export function simulationCopy(metadata: SimulationMetadata, locale: Locale): SimulationMetadata {
  return locale === 'vi' ? { ...metadata, ...vi[metadata.id] } : metadata;
}
export const viLabels: Record<string, string> = {
  trajectory: 'Quỹ đạo',
  photosynthesisRate: 'Tốc độ quang hợp',
  respirationRate: 'Tốc độ hô hấp',
  netRate: 'Tốc độ ròng',
  oxygenReleased: 'O₂ giải phóng',
  co2Consumed: 'CO₂ tiêu thụ',
  notes: 'Ghi chú',
  neutralized: 'Trung hòa',
  excess: 'Chất dư',
  observation: 'Hiện tượng',
  valueA: 'Giá trị A',
  valueB: 'Giá trị B',
  crossProductL: 'Tích chéo trái',
  crossProductR: 'Tích chéo phải',
  comparison: 'So sánh',
  decimalA: 'Số thập phân A',
  decimalB: 'Số thập phân B',
  equivalentA: 'Phân số tương đương A',
  equivalentB: 'Phân số tương đương B',
  explanation: 'Giải thích',
  speed: 'Vận tốc đầu',
  gravity: 'Gia tốc trọng trường',
  angle: 'Góc ném',
  range: 'Tầm xa',
  maxHeight: 'Độ cao cực đại',
  flightTime: 'Thời gian bay',
  peakTime: 'Thời điểm đạt đỉnh',
  baseAmount: 'Khối lượng bazơ',
  acidAmount: 'Thể tích axit',
  co2Produced: 'CO₂ tạo thành',
  sunlight: 'Ánh sáng',
  water: 'Nước',
  leafArea: 'Diện tích lá',
  co2: 'CO₂',
  numeratorA: 'Tử số A',
  numeratorB: 'Tử số B',
  denominatorA: 'Mẫu số A',
  denominatorB: 'Mẫu số B',
  commonDenom: 'Mẫu số chung',
};

const viTerms: ReadonlyMap<string, string> = new Map([
  ['degrees', 'độ'],
  ['dimensionless', 'không thứ nguyên'],
  ['mL (approx)', 'mL (ước tính)'],
  ['cm² (scaled)', 'cm² (đã tính theo tỉ lệ)'],
  ['arbitrary units', 'đơn vị tương đối'],
  ['0-1 fraction (1 = full light)', '0–1 (1 = đủ ánh sáng)'],
  ['0-1 fraction (1 = high)', '0–1 (1 = cao)'],
  ['0-1 fraction (1 = sufficient)', '0–1 (1 = đủ)'],
  ['true', 'Có'],
  ['false', 'Không'],
  ['none', 'Không có'],
  ['base', 'Bazơ'],
  ['acid', 'Axit'],
  ['equal', 'Bằng nhau'],
  ['greater', 'Lớn hơn'],
  ['less', 'Nhỏ hơn'],
  ['The fractions are equal (cross products equal).', 'Hai phân số bằng nhau vì hai tích chéo bằng nhau.'],
  ['Fraction A is greater than fraction B.', 'Phân số A lớn hơn phân số B.'],
  ['Fraction A is less than fraction B.', 'Phân số A nhỏ hơn phân số B.'],
  [
    'Model predicts carbon dioxide bubbles forming as the reaction proceeds.',
    'Mô hình dự đoán có bọt khí CO₂ khi phản ứng diễn ra.',
  ],
  [
    'No significant gas predicted under these input ranges.',
    'Mô hình dự đoán lượng khí không đáng kể trong phạm vi đầu vào này.',
  ],
  [
    'Low light: respiration dominates (net rate negative).',
    'Khi thiếu sáng, hô hấp chiếm ưu thế (tốc độ ròng âm).',
  ],
  ['Water-limited: photosynthesis is strongly reduced.', 'Thiếu nước làm quang hợp giảm mạnh.'],
  ['CO₂-limited: photosynthesis is strongly reduced.', 'Thiếu CO₂ làm quang hợp giảm mạnh.'],
]);

// Localize display strings only. Comparisons retain the original units in storage.
export function simulationTerm(text: string, locale: Locale) {
  return locale === 'vi' ? (viTerms.get(text) ?? text) : text;
}

export function validationMessages(errors: string[], locale: Locale) {
  if (locale === 'en') return errors;
  return errors.map((error) => {
    const match = /^"([^"]+)" (.+)$/.exec(error);
    if (!match) return error;
    const label = viLabels[match[1]] ?? match[1];
    const range = /^must be between (.+) and (.+) \(got (.+)\)$/.exec(match[2]);
    if (range) return `${label} phải nằm trong khoảng ${range[1]} đến ${range[2]} (đã nhập ${range[3]}).`;
    if (match[2] === 'must be a finite number') return `${label} phải là số hữu hạn.`;
    if (match[2] === 'is not a valid input for this simulation')
      return `${label} không phải đầu vào hợp lệ cho mô phỏng này.`;
    return error;
  });
}
