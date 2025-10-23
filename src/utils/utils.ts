export function buildQuery(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });

  return `?${searchParams.toString()}`;
}

export const departmentsDataJson = [
  {
    label: 'Nội Tim mạch - Tổng quát',
    symptoms:
      'Đau thắt ngực / Tim đập nhanh kèm khó thở / Mạch không đều / Rối loạn mỡ máu / Tiền sử có bệnh lý cao huyết áp...',
    value: 'noi-tim-mach-tong-quat'
  },
  {
    label: 'Nội thần kinh',
    symptoms:
      'Ngồi lâu đứng dậy bị choáng / Không ngồi được / Ăn uống khó khăn / Thở khó / Mất ngủ thường xuyên / Đau đầu không rõ nguyên nhân / Mất trí nhớ tạm thời...',
    value: 'noi-than-kinh'
  },
  {
    label: 'Nội tổng quát',
    symptoms:
      'Khám & tầm soát tổng quát, nếu phát hiện bệnh lý các bác sĩ sẽ tư vấn và hướng dẫn điều trị đúng chuyên khoa.',
    value: 'noi-tong-quat'
  },
  {
    label: 'Cơ Xương Khớp',
    symptoms:
      'Đau các khớp tay - chân / Đau lưng / Trật khớp / Bong gân / Gãy xương / Chấn thương thể thao / Tiền sử có viêm khớp dạng thấp - viêm khớp cột sống - viêm cơ tự miễn...',
    value: 'co-xuong-khop'
  },
  {
    label: 'Đột quỵ',
    symptoms:
      'Tê hoặc yếu cơ, tay chân, thường ở một bên cơ thể / Chóng mặt hoặc mất thăng bằng / Rối loạn ngôn ngữ / Đau đầu dữ dội không có lý do / Tiền sử tai biến...',
    value: 'dot-quy'
  },
  {
    label: 'Tiêu hóa',
    symptoms:
      'Đau rát hoặc đau âm ỉ vùng bụng / Ợ hơi - ợ chua / Trào ngược thức ăn / Rối loạn đi cầu / Tiền sử có bệnh lý viêm - loét dạ dày hoặc viêm tuỵ...',
    value: 'tieu-hoa'
  },
  {
    label: 'Tim mạch',
    symptoms:
      'Đau thắt ngực / Tim đập nhanh kèm khó thở / Mạch không đều / Rối loạn mỡ máu / Tiền sử có bệnh lý cao huyết áp...',
    value: 'tim-mach'
  },
  {
    label: 'Nội tiết',
    symptoms:
      'Sụt cân không rõ nguyên nhân / Khát nước nhiều / Vết thương lâu lành / Mắt lồi / Tiền sử có bệnh tiểu đường - bướu cổ hoặc Bệnh lý tuyến giáp...',
    value: 'noi-tiet'
  },
  {
    label: 'Da liễu',
    symptoms: 'Ngứa ngoài da / Da tróc vảy / Da nứt nẻ / Nổi mẩn đỏ / Sạm da / Mụn / Chai sần / Nấm tóc...',
    value: 'da-lieu'
  },
  {
    label: 'Hô hấp - Hồi sức tim mạch',
    symptoms: 'Ho kéo dài / Thở khò khè / Thở có tiếng rít / Đờm có máu / Tiền sử có bệnh lao phổi - hen - suyễn...',
    value: 'ho-hap---hoi-suc-tim-mach'
  },
  {
    label: 'Ngoại chấn thương',
    symptoms:
      'Khám và điều trị các tổn thương do va đập, té ngã, tai nạn…: Đau tại vùng bị chấn thương (đau đầu, đau cổ, đau lưng, đau chi…), Sưng, bầm tím, tụ máu dưới da, Biến dạng chi, sưng nề, hạn chế vận động, Mất cảm giác hoặc tê bì tại vùng tổn thương, Chảy máu mũi, tai sau chấn thương đầu',
    value: 'ngoai-chan-thuong'
  },
  {
    label: 'Ngoại tổng quát',
    symptoms:
      'Khám và điều trị các bệnh lý ngoại khoa không do chấn thương, như ổ bụng, tuyến giáp, thoát vị…: Đau bụng (âm ỉ hoặc dữ dội, khu trú hoặc lan tỏa); Nôn, buồn nôn, chướng bụng; Bí trung đại tiện / Tiêu chảy kéo dài; Sưng đau vùng bẹn, đặc biệt khi ho hoặc vận động (nghi thoát vị); Sưng, đau vùng hậu môn, chảy dịch, chảy máu (nứt kẽ, áp-xe, trĩ); Đau vùng thắt lưng lan xuống háng (nghi sỏi niệu); …',
    value: 'ngoai-tong-quat'
  },
  {
    label: 'Phẫu Thuật Tim - Lồng Ngực Mạch Máu',
    symptoms:
      'Nổi hạch cổ - hạch nách / Khàn giọng / Nuốt nghẹn / Tăng tiết mồ hôi tay - nách / Dị dạng lồng ngực/ Nổi tĩnh mạch chân / Tiền sử có bệnh lý tuyến giáp - tuyến vú...',
    value: 'phau-thuat-tim---long-nguc-mach-mau'
  },
  {
    label: 'Suy tim- Bệnh mạch vành',
    symptoms: 'Khó thở khi gắng sức / Đau ngực / Tiểu ít / Phù chân / Hoa mắt chóng mặt...',
    value: 'suy-tim--benh-mach-vanh'
  },
  {
    label: 'Tai Mũi Họng',
    symptoms:
      'Đau họng / Khó nuốt / Nuốt vướng / Đau ù tai / Nghe kém / Chảy mủ tai / Nghẹt - chảy mũi / Ngủ ngáy / Tiền sử có viêm tai giữa hoặc viêm xoang...',
    value: 'tai-mui-hong'
  },
  {
    label: 'TÂM LÝ',
    symptoms: 'Chậm nói, tăng động, không tập trung, hành vi bất thường',
    value: 'tam-ly'
  },
  {
    label: 'Dinh dưỡng',
    symptoms: 'Biếng ăn, kém ăn, chậm tăng cân, suy dinh dưỡng, thừa cân, béo phì',
    value: 'dinh-duong'
  },
  {
    label: 'Hô hấp- Suyễn',
    symptoms: 'Khò khè; Ho kéo dài, khó thở, hen suyễn, khàn tiếng',
    value: 'ho-hap--suyen'
  },
  {
    label: 'Âm Ngữ Trị Liệu',
    symptoms:
      'Khó khăn về ngôn ngữ, giao tiếp không lời và có lời, phát âm, nghe, chơi đùa, chậm phát triển vận động, thực hiện các hoạt động sinh hoạt hằng ngày khó khăn.',
    value: 'am-ngu-tri-lieu'
  },
  {
    label: 'Chỉnh hình',
    symptoms:
      'Bàn chân bẹt; Chân cong (vòng kiềng), thừa ngón, dính ngón tay/chân; Ngực lõm, ngực gồ, gù, vẹo cột sống, đau khớp háng, gãy xương do té, thay băng bó bột',
    value: 'chinh-hinh'
  },
  {
    label: 'Dị ứng',
    symptoms: 'Nổi mề đay, viêm mũi dị ứng kéo dài; test tìm dị nguyên',
    value: 'di-ung'
  },
  {
    label: 'Mắt',
    symptoms: 'Mắt nhìn mờ / Đau / Cộm ngứa / Đỏ mắt / Lẹo...',
    value: 'mat'
  }
];
