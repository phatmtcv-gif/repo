export function buildQuery(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });

  return `?${searchParams.toString()}`;
}

// export const departmentsDataJson = [
//   {
//     label: 'Nội Tim mạch - Tổng quát',
//     symptoms:
//       'Đau thắt ngực / Tim đập nhanh kèm khó thở / Mạch không đều / Rối loạn mỡ máu / Tiền sử có bệnh lý cao huyết áp...',
//     value: 'noi-tim-mach-tong-quat'
//   },
//   {
//     label: 'Nội thần kinh',
//     symptoms:
//       'Ngồi lâu đứng dậy bị choáng / Không ngồi được / Ăn uống khó khăn / Thở khó / Mất ngủ thường xuyên / Đau đầu không rõ nguyên nhân / Mất trí nhớ tạm thời...',
//     value: 'noi-than-kinh'
//   },
//   {
//     label: 'Nội tổng quát',
//     symptoms:
//       'Khám & tầm soát tổng quát, nếu phát hiện bệnh lý các bác sĩ sẽ tư vấn và hướng dẫn điều trị đúng chuyên khoa.',
//     value: 'noi-tong-quat'
//   },
//   {
//     label: 'Cơ Xương Khớp',
//     symptoms:
//       'Đau các khớp tay - chân / Đau lưng / Trật khớp / Bong gân / Gãy xương / Chấn thương thể thao / Tiền sử có viêm khớp dạng thấp - viêm khớp cột sống - viêm cơ tự miễn...',
//     value: 'co-xuong-khop'
//   },
//   {
//     label: 'Đột quỵ',
//     symptoms:
//       'Tê hoặc yếu cơ, tay chân, thường ở một bên cơ thể / Chóng mặt hoặc mất thăng bằng / Rối loạn ngôn ngữ / Đau đầu dữ dội không có lý do / Tiền sử tai biến...',
//     value: 'dot-quy'
//   },
//   {
//     label: 'Tiêu hóa',
//     symptoms:
//       'Đau rát hoặc đau âm ỉ vùng bụng / Ợ hơi - ợ chua / Trào ngược thức ăn / Rối loạn đi cầu / Tiền sử có bệnh lý viêm - loét dạ dày hoặc viêm tuỵ...',
//     value: 'tieu-hoa'
//   },
//   {
//     label: 'Tim mạch',
//     symptoms:
//       'Đau thắt ngực / Tim đập nhanh kèm khó thở / Mạch không đều / Rối loạn mỡ máu / Tiền sử có bệnh lý cao huyết áp...',
//     value: 'tim-mach'
//   },
//   {
//     label: 'Nội tiết',
//     symptoms:
//       'Sụt cân không rõ nguyên nhân / Khát nước nhiều / Vết thương lâu lành / Mắt lồi / Tiền sử có bệnh tiểu đường - bướu cổ hoặc Bệnh lý tuyến giáp...',
//     value: 'noi-tiet'
//   },
//   {
//     label: 'Da liễu',
//     symptoms: 'Ngứa ngoài da / Da tróc vảy / Da nứt nẻ / Nổi mẩn đỏ / Sạm da / Mụn / Chai sần / Nấm tóc...',
//     value: 'da-lieu'
//   },
//   {
//     label: 'Hô hấp - Hồi sức tim mạch',
//     symptoms: 'Ho kéo dài / Thở khò khè / Thở có tiếng rít / Đờm có máu / Tiền sử có bệnh lao phổi - hen - suyễn...',
//     value: 'ho-hap---hoi-suc-tim-mach'
//   },
//   {
//     label: 'Ngoại chấn thương',
//     symptoms:
//       'Khám và điều trị các tổn thương do va đập, té ngã, tai nạn…: Đau tại vùng bị chấn thương (đau đầu, đau cổ, đau lưng, đau chi…), Sưng, bầm tím, tụ máu dưới da, Biến dạng chi, sưng nề, hạn chế vận động, Mất cảm giác hoặc tê bì tại vùng tổn thương, Chảy máu mũi, tai sau chấn thương đầu',
//     value: 'ngoai-chan-thuong'
//   },
//   {
//     label: 'Ngoại tổng quát',
//     symptoms:
//       'Khám và điều trị các bệnh lý ngoại khoa không do chấn thương, như ổ bụng, tuyến giáp, thoát vị…: Đau bụng (âm ỉ hoặc dữ dội, khu trú hoặc lan tỏa); Nôn, buồn nôn, chướng bụng; Bí trung đại tiện / Tiêu chảy kéo dài; Sưng đau vùng bẹn, đặc biệt khi ho hoặc vận động (nghi thoát vị); Sưng, đau vùng hậu môn, chảy dịch, chảy máu (nứt kẽ, áp-xe, trĩ); Đau vùng thắt lưng lan xuống háng (nghi sỏi niệu); …',
//     value: 'ngoai-tong-quat'
//   },
//   {
//     label: 'Phẫu Thuật Tim - Lồng Ngực Mạch Máu',
//     symptoms:
//       'Nổi hạch cổ - hạch nách / Khàn giọng / Nuốt nghẹn / Tăng tiết mồ hôi tay - nách / Dị dạng lồng ngực/ Nổi tĩnh mạch chân / Tiền sử có bệnh lý tuyến giáp - tuyến vú...',
//     value: 'phau-thuat-tim---long-nguc-mach-mau'
//   },
//   {
//     label: 'Suy tim- Bệnh mạch vành',
//     symptoms: 'Khó thở khi gắng sức / Đau ngực / Tiểu ít / Phù chân / Hoa mắt chóng mặt...',
//     value: 'suy-tim--benh-mach-vanh'
//   },
//   {
//     label: 'Tai Mũi Họng',
//     symptoms:
//       'Đau họng / Khó nuốt / Nuốt vướng / Đau ù tai / Nghe kém / Chảy mủ tai / Nghẹt - chảy mũi / Ngủ ngáy / Tiền sử có viêm tai giữa hoặc viêm xoang...',
//     value: 'tai-mui-hong'
//   },
//   {
//     label: 'TÂM LÝ',
//     symptoms: 'Chậm nói, tăng động, không tập trung, hành vi bất thường',
//     value: 'tam-ly'
//   },
//   {
//     label: 'Dinh dưỡng',
//     symptoms: 'Biếng ăn, kém ăn, chậm tăng cân, suy dinh dưỡng, thừa cân, béo phì',
//     value: 'dinh-duong'
//   },
//   {
//     label: 'Hô hấp- Suyễn',
//     symptoms: 'Khò khè; Ho kéo dài, khó thở, hen suyễn, khàn tiếng',
//     value: 'ho-hap--suyen'
//   },
//   {
//     label: 'Âm Ngữ Trị Liệu',
//     symptoms:
//       'Khó khăn về ngôn ngữ, giao tiếp không lời và có lời, phát âm, nghe, chơi đùa, chậm phát triển vận động, thực hiện các hoạt động sinh hoạt hằng ngày khó khăn.',
//     value: 'am-ngu-tri-lieu'
//   },
//   {
//     label: 'Chỉnh hình',
//     symptoms:
//       'Bàn chân bẹt; Chân cong (vòng kiềng), thừa ngón, dính ngón tay/chân; Ngực lõm, ngực gồ, gù, vẹo cột sống, đau khớp háng, gãy xương do té, thay băng bó bột',
//     value: 'chinh-hinh'
//   },
//   {
//     label: 'Dị ứng',
//     symptoms: 'Nổi mề đay, viêm mũi dị ứng kéo dài; test tìm dị nguyên',
//     value: 'di-ung'
//   },
//   {
//     label: 'Mắt',
//     symptoms: 'Mắt nhìn mờ / Đau / Cộm ngứa / Đỏ mắt / Lẹo...',
//     value: 'mat'
//   }
// ];

export const departmentsDataJson = [
  {
    label: 'Nội Tim mạch - Tổng quát',
    symptoms: [
      {
        id: 'dau-that-nguc',
        name: 'Đau thắt ngực',
        description:
          'Cảm giác bó chặt, đè nặng hoặc bỏng rát ở giữa ngực; có thể lan ra tay, vai, cổ hoặc hàm và thường nặng hơn khi gắng sức.'
      },
      {
        id: 'tim-dap-nhanh-kho-tho',
        name: 'Tim đập nhanh kèm khó thở',
        description: 'Cảm giác tim đập dồn dập hoặc bỏ lỡ nhịp đi kèm thở hụt hơi, như không lấy đủ không khí.'
      },
      {
        id: 'mach-khong-deu',
        name: 'Mạch không đều',
        description: "Nhịp tim lúc nhanh lúc chậm hoặc bỏ nhịp, cảm thấy 'khập khiễng' trong lồng ngực."
      },
      {
        id: 'roi-loan-mo-mau',
        name: 'Rối loạn mỡ máu',
        description:
          'Cholesterol hoặc triglycerid trong máu cao, thường không có triệu chứng rõ ràng nhưng làm tăng nguy cơ bệnh tim mạch.'
      },
      {
        id: 'tien-su-cao-huyet-ap',
        name: 'Tiền sử cao huyết áp',
        description:
          'Đã được chẩn đoán huyết áp cao trước đây; thường không gây triệu chứng nhưng có thể đau đầu, chóng mặt khi tăng cao.'
      }
    ],
    value: 'noi-tim-mach-tong-quat'
  },
  {
    label: 'Nội thần kinh',
    symptoms: [
      {
        id: 'ngoi-lau-dung-day-bi-choang',
        name: 'Ngồi lâu đứng dậy bị choáng',
        description: 'Đứng lên đột ngột thấy choáng váng hoặc tối sầm do tụt huyết áp tư thế.'
      },
      {
        id: 'khong-ngoi-duoc',
        name: 'Không ngồi được',
        description: 'Khó hoặc không thể duy trì tư thế ngồi do yếu cơ, đau nhiều hoặc rối loạn thăng bằng.'
      },
      {
        id: 'an-uong-kho-khan',
        name: 'Ăn uống khó khăn',
        description: 'Khó đưa thức ăn vào miệng hoặc khó nuốt; dễ sặc, nghẹn.'
      },
      {
        id: 'tho-kho',
        name: 'Thở khó',
        description: 'Cảm giác thiếu không khí, phải gắng sức để thở.'
      },
      {
        id: 'mat-ngu-thuong-xuyen',
        name: 'Mất ngủ thường xuyên',
        description: 'Khó vào giấc, ngủ chập chờn hoặc thức dậy sớm kéo dài.'
      },
      {
        id: 'dau-dau-khong-ro-nguyen-nhan',
        name: 'Đau đầu không rõ nguyên nhân',
        description: 'Đau đầu dai dẳng hoặc dữ dội mà không biết lý do cụ thể.'
      },
      {
        id: 'mat-tri-nho-tam-thoi',
        name: 'Mất trí nhớ tạm thời',
        description: 'Đột ngột quên việc vừa xảy ra hoặc quên đường đi, sau đó hồi phục một phần.'
      }
    ],
    value: 'noi-than-kinh'
  },
  {
    label: 'Nội tổng quát',
    symptoms: [
      {
        id: 'kham-tam-soat-tong-quat',
        name: 'Khám & tầm soát tổng quát',
        description:
          'Khám toàn diện cơ thể để phát hiện sớm bệnh; nếu phát hiện vấn đề sẽ được hướng dẫn đến đúng chuyên khoa.'
      }
    ],
    value: 'noi-tong-quat'
  },
  {
    label: 'Cơ Xương Khớp',
    symptoms: [
      {
        id: 'dau-cac-khop-tay-chan',
        name: 'Đau các khớp tay - chân',
        description: 'Các khớp sưng, đau, cứng buổi sáng hoặc khi vận động.'
      },
      {
        id: 'dau-lung',
        name: 'Đau lưng',
        description: 'Âm ỉ hoặc nhói vùng lưng; có thể lan xuống mông, chân khi bị chèn dây thần kinh.'
      },
      {
        id: 'trat-khop',
        name: 'Trật khớp',
        description: 'Khớp bị lệch khỏi vị trí bình thường, gây đau nhiều và biến dạng khớp.'
      },
      {
        id: 'bong-gan',
        name: 'Bong gân',
        description: 'Giãn/rách dây chằng quanh khớp do xoắn vặn, gây sưng đau và khó cử động.'
      },
      {
        id: 'gay-xuong',
        name: 'Gãy xương',
        description: 'Xương nứt hoặc gãy, đau chói, sưng và hạn chế vận động; có thể biến dạng chi.'
      },
      {
        id: 'chan-thuong-the-thao',
        name: 'Chấn thương thể thao',
        description: 'Đau, sưng hoặc hạn chế cử động sau khi chơi thể thao do quá tải hay va chạm.'
      },
      {
        id: 'tien-su-viem-khop-tu-mien',
        name: 'Tiền sử viêm khớp dạng thấp/viêm cột sống dính khớp/viêm cơ tự miễn',
        description: 'Đã từng được chẩn đoán các bệnh viêm tự miễn gây đau, cứng khớp hoặc yếu cơ kéo dài.'
      }
    ],
    value: 'co-xuong-khop'
  },
  {
    label: 'Đột quỵ',
    symptoms: [
      {
        id: 'te-yeu-co-mot-ben',
        name: 'Tê hoặc yếu cơ một bên cơ thể',
        description: 'Đột ngột tê bì hoặc yếu mặt, tay hay chân, thường chỉ ở một bên.'
      },
      {
        id: 'chong-mat-mat-thang-bang',
        name: 'Chóng mặt hoặc mất thăng bằng',
        description: 'Đột ngột loạng choạng, khó đi lại hoặc dễ ngã.'
      },
      {
        id: 'roi-loan-ngon-ngu',
        name: 'Rối loạn ngôn ngữ',
        description: 'Đột ngột nói khó, nói lắp, nói không rõ hoặc không hiểu được người khác.'
      },
      {
        id: 'dau-dau-du-doi',
        name: 'Đau đầu dữ dội không có lý do',
        description: 'Cơn đau đầu đột ngột, dữ dội khác thường so với trước đây.'
      },
      {
        id: 'tien-su-tai-bien',
        name: 'Tiền sử tai biến',
        description: 'Đã từng bị đột quỵ hoặc cơn thiếu máu não thoáng qua trước đó.'
      }
    ],
    value: 'dot-quy'
  },
  {
    label: 'Tiêu hóa',
    symptoms: [
      {
        id: 'dau-rat-dau-am-i-bung',
        name: 'Đau rát hoặc đau âm ỉ vùng bụng',
        description: 'Cảm giác bỏng rát hoặc âm ỉ ở bụng, có thể tăng sau ăn hay về đêm.'
      },
      {
        id: 'op-hoi-op-chua',
        name: 'Ợ hơi - ợ chua',
        description: 'Khí hoặc axit từ dạ dày trào lên miệng gây chua, nóng rát sau xương ức.'
      },
      {
        id: 'trao-nguoc-thuc-an',
        name: 'Trào ngược thức ăn',
        description: 'Thức ăn hoặc dịch vị trào ngược lên cổ họng, có vị chua hoặc đắng.'
      },
      {
        id: 'roi-loan-di-cau',
        name: 'Rối loạn đi cầu',
        description: 'Táo bón, tiêu chảy hoặc xen kẽ hai tình trạng trong nhiều ngày.'
      },
      {
        id: 'tien-su-viem-loet-da-day',
        name: 'Tiền sử viêm - loét dạ dày hoặc viêm tụy',
        description: 'Đã được chẩn đoán loét dạ dày/tá tràng hoặc viêm tụy trước đó.'
      }
    ],
    value: 'tieu-hoa'
  },
  {
    label: 'Tim mạch',
    symptoms: [
      {
        id: 'dau-that-nguc-tim-mach',
        name: 'Đau thắt ngực',
        description: 'Cảm giác bó chặt, đè nặng hoặc bỏng rát ở giữa ngực; có thể lan ra tay, vai, cổ hoặc hàm.'
      },
      {
        id: 'tim-dap-nhanh-kho-tho-tim-mach',
        name: 'Tim đập nhanh kèm khó thở',
        description: 'Nhịp tim nhanh, hồi hộp kèm hụt hơi hoặc khó thở.'
      },
      {
        id: 'mach-khong-deu-tim-mach',
        name: 'Mạch không đều',
        description: 'Nhịp tim thất thường, lúc nhanh lúc chậm hoặc bỏ nhịp.'
      },
      {
        id: 'roi-loan-mo-mau-tim-mach',
        name: 'Rối loạn mỡ máu',
        description: 'Chỉ số mỡ máu cao (cholesterol, triglycerid), tăng nguy cơ xơ vữa mạch.'
      },
      {
        id: 'tien-su-cao-huyet-ap-tim-mach',
        name: 'Tiền sử cao huyết áp',
        description: 'Đã từng được chẩn đoán huyết áp cao, cần theo dõi định kỳ.'
      }
    ],
    value: 'tim-mach'
  },
  {
    label: 'Nội tiết',
    symptoms: [
      {
        id: 'sut-can-khong-ro-nguyen-nhan',
        name: 'Sụt cân không rõ nguyên nhân',
        description: 'Giảm cân đáng kể mà không ăn kiêng hay tập luyện nhiều hơn.'
      },
      {
        id: 'khat-nuoc-nhieu',
        name: 'Khát nước nhiều',
        description: 'Cảm giác khát liên tục, phải uống nước thường xuyên, có thể kèm đi tiểu nhiều.'
      },
      {
        id: 'vet-thuong-lau-lanh',
        name: 'Vết thương lâu lành',
        description: 'Vết xước/cắn/loét da chậm khô và khó lành hơn bình thường.'
      },
      {
        id: 'mat-loi',
        name: 'Mắt lồi',
        description: 'Mắt trông lồi ra hơn bình thường, thường gặp trong cường giáp.'
      },
      {
        id: 'tien-su-tieu-duong-tuyen-giap',
        name: 'Tiền sử tiểu đường/bướu cổ/bệnh tuyến giáp',
        description: 'Đã từng được chẩn đoán các bệnh lý nội tiết này và cần theo dõi.'
      }
    ],
    value: 'noi-tiet'
  },
  {
    label: 'Da liễu',
    symptoms: [
      {
        id: 'ngua-ngoai-da',
        name: 'Ngứa ngoài da',
        description: 'Cảm giác ngứa râm ran hoặc muốn gãi liên tục trên da.'
      },
      {
        id: 'da-troc-vay',
        name: 'Da tróc vảy',
        description: 'Da bong vảy khô, từng mảng mỏng như phấn.'
      },
      {
        id: 'da-nut-ne',
        name: 'Da nứt nẻ',
        description: 'Da khô, nứt rạn; có thể rớm máu khi khô nặng.'
      },
      {
        id: 'noi-man-do',
        name: 'Nổi mẩn đỏ',
        description: 'Các đốm hoặc mảng đỏ trên da, có thể ngứa hoặc rát.'
      },
      {
        id: 'sam-da',
        name: 'Sạm da',
        description: 'Vùng da sậm màu hơn xung quanh, không đều màu.'
      },
      {
        id: 'mun',
        name: 'Mụn',
        description: 'Nốt sẩn, nhân trắng/đen hoặc mụn viêm trên mặt, lưng, ngực.'
      },
      {
        id: 'chai-san',
        name: 'Chai sần',
        description: 'Vùng da dày, cứng do tỳ đè hoặc ma sát kéo dài.'
      },
      {
        id: 'nam-toc',
        name: 'Nấm tóc',
        description: 'Da đầu ngứa, rụng tóc từng mảng, có vảy.'
      }
    ],
    value: 'da-lieu'
  },
  {
    label: 'Hô hấp - Hồi sức tim mạch',
    symptoms: [
      {
        id: 'ho-keo-dai',
        name: 'Ho kéo dài',
        description: 'Ho liên tục nhiều tuần, có hoặc không có đờm.'
      },
      {
        id: 'tho-kho-khe',
        name: 'Thở khò khè',
        description: 'Âm thanh rít, huýt sáo khi thở ra do đường thở hẹp.'
      },
      {
        id: 'tho-co-tieng-rit',
        name: 'Thở có tiếng rít',
        description: 'Tiếng rít to khi hít vào hoặc thở ra, dấu hiệu tắc nghẽn đường thở.'
      },
      {
        id: 'dom-co-mau',
        name: 'Đờm có máu',
        description: 'Khạc ra chất nhầy lẫn máu tươi hoặc sẫm màu.'
      },
      {
        id: 'tien-su-lao-phoi-hen-suyen',
        name: 'Tiền sử lao phổi - hen - suyễn',
        description: 'Đã từng mắc các bệnh hô hấp mạn tính cần theo dõi lâu dài.'
      }
    ],
    value: 'ho-hap---hoi-suc-tim-mach'
  },
  {
    label: 'Ngoại chấn thương',
    symptoms: [
      {
        id: 'dau-tai-vung-chan-thuong',
        name: 'Đau tại vùng bị chấn thương',
        description: 'Đau ở đầu, cổ, lưng hoặc tay chân sau va đập, té ngã.'
      },
      {
        id: 'sung-bam-tim-tu-mau-duoi-da',
        name: 'Sưng, bầm tím, tụ máu dưới da',
        description: 'Vùng tổn thương sưng to, đổi màu tím bầm do xuất huyết dưới da.'
      },
      {
        id: 'bien-dang-chi-sung-ne-han-che-van-dong',
        name: 'Biến dạng chi, sưng nề, hạn chế vận động',
        description: 'Tay/chân lệch trục, khó cử động bình thường.'
      },
      {
        id: 'mat-cam-giac-te-bi-vung-ton-thuong',
        name: 'Mất cảm giác hoặc tê bì vùng tổn thương',
        description: 'Tê rần, giảm cảm giác chạm hoặc đau tại chỗ chấn thương.'
      },
      {
        id: 'chay-mau-mui-tai-sau-chan-thuong-dau',
        name: 'Chảy máu mũi, tai sau chấn thương đầu',
        description: 'Có máu chảy từ mũi hoặc tai sau khi bị va đập vùng đầu.'
      }
    ],
    value: 'ngoai-chan-thuong'
  },
  {
    label: 'Ngoại tổng quát',
    symptoms: [
      {
        id: 'dau-bung-am-i-du-doi-khu-tru-lan-toa',
        name: 'Đau bụng (âm ỉ hoặc dữ dội, khu trú hoặc lan tỏa)',
        description: 'Đau ở bụng với nhiều kiểu khác nhau; có thể lan hoặc chỉ đau một điểm.'
      },
      {
        id: 'non-buon-non-chuong-bung',
        name: 'Nôn, buồn nôn, chướng bụng',
        description: 'Cảm giác muốn ói, ói mửa và bụng căng đầy hơi.'
      },
      {
        id: 'bi-trung-dai-tien-tieu-chay-keo-dai',
        name: 'Bí trung đại tiện / Tiêu chảy kéo dài',
        description: 'Không đánh hơi/đi tiêu được hoặc tiêu chảy nhiều ngày không dứt.'
      },
      {
        id: 'sung-dau-vung-ben-nghi-thoat-vi',
        name: 'Sưng đau vùng bẹn (nghi thoát vị)',
        description: 'Khối phồng ở bẹn to hơn khi ho hoặc rặn, gây căng tức.'
      },
      {
        id: 'sung-dau-vung-hau-mon-chay-dich-mau',
        name: 'Sưng, đau vùng hậu môn, chảy dịch, chảy máu',
        description: 'Đau rát, chảy dịch hay máu ở hậu môn như nứt kẽ, áp-xe, trĩ.'
      },
      {
        id: 'dau-that-lung-lan-xuong-hang-nghi-soi-nieu',
        name: 'Đau thắt lưng lan xuống háng (nghi sỏi niệu)',
        description: 'Đau quặn từng cơn ở lưng dưới lan xuống bụng dưới/háng, có thể tiểu buốt hoặc tiểu máu.'
      }
    ],
    value: 'ngoai-tong-quat'
  },
  {
    label: 'Phẫu Thuật Tim - Lồng Ngực Mạch Máu',
    symptoms: [
      {
        id: 'noi-hach-co-hach-nach',
        name: 'Nổi hạch cổ - hạch nách',
        description: 'Sờ thấy hạch nổi dưới da ở cổ hoặc nách, thường là cục tròn nhỏ, di động.'
      },
      {
        id: 'khan-giong',
        name: 'Khàn giọng',
        description: 'Giọng nói khàn, rè, khó phát âm rõ kéo dài.'
      },
      {
        id: 'nuot-nghen',
        name: 'Nuốt nghẹn',
        description: 'Cảm giác mắc kẹt khi nuốt thức ăn, khó nuốt trơn tru.'
      },
      {
        id: 'tang-tiet-mo-hoi-tay-nach',
        name: 'Tăng tiết mồ hôi tay - nách',
        description: 'Ra mồ hôi nhiều ở tay hoặc nách dù không nóng hay vận động.'
      },
      {
        id: 'di-dang-long-nguc',
        name: 'Dị dạng lồng ngực',
        description: 'Thành ngực lõm hoặc ức nhô ra bất thường.'
      },
      {
        id: 'noi-tinh-mach-chan',
        name: 'Nổi tĩnh mạch chân',
        description: 'Tĩnh mạch ở chân nổi to, ngoằn ngoèo (giãn tĩnh mạch).'
      },
      {
        id: 'tien-su-benh-tuyen-giap-tuyen-vu',
        name: 'Tiền sử bệnh tuyến giáp - tuyến vú',
        description: 'Đã từng có bệnh ở tuyến giáp hoặc tuyến vú cần theo dõi phẫu thuật.'
      }
    ],
    value: 'phau-thuat-tim---long-nguc-mach-mau'
  },
  {
    label: 'Suy tim - Bệnh mạch vành',
    symptoms: [
      {
        id: 'kho-tho-khi-gang-suc',
        name: 'Khó thở khi gắng sức',
        description: 'Thở hụt hơi khi leo cầu thang, đi bộ nhanh hoặc làm việc nặng.'
      },
      {
        id: 'dau-nguc-suy-tim',
        name: 'Đau ngực',
        description: 'Cảm giác nặng, bó chặt hoặc nóng rát ở ngực khi hoạt động.'
      },
      {
        id: 'tieu-it',
        name: 'Tiểu ít',
        description: 'Lượng nước tiểu giảm so với bình thường, đặc biệt về đêm.'
      },
      {
        id: 'phu-chan',
        name: 'Phù chân',
        description: 'Chân, cổ chân sưng, ấn lõm; sưng tăng về chiều.'
      },
      {
        id: 'hoa-mat-chong-mat',
        name: 'Hoa mắt chóng mặt',
        description: 'Cảm giác quay cuồng hoặc muốn ngã, đặc biệt khi đứng dậy.'
      }
    ],
    value: 'suy-tim--benh-mach-vanh'
  },
  {
    label: 'Tai Mũi Họng',
    symptoms: [
      { id: 'dau-hong', name: 'Đau họng', description: 'Rát họng, nuốt đau, có thể kèm sốt hoặc khàn tiếng.' },
      { id: 'kho-nuot', name: 'Khó nuốt', description: 'Nuốt đau hoặc nuốt vướng, cảm giác thức ăn đi chậm.' },
      { id: 'nuot-vuong', name: 'Nuốt vướng', description: 'Cảm giác mắc nghẹn ở cổ, dù vẫn nuốt được.' },
      { id: 'dau-u-tai', name: 'Đau ù tai', description: 'Đau tai kèm tiếng ù, ve ve trong tai.' },
      { id: 'nghe-kem', name: 'Nghe kém', description: 'Nghe không rõ, phải vặn to âm lượng hoặc nhờ nhắc lại.' },
      { id: 'chay-mu-tai', name: 'Chảy mủ tai', description: 'Dịch vàng/xanh hoặc hôi chảy ra từ ống tai.' },
      { id: 'nghet-chay-mui', name: 'Nghẹt - chảy mũi', description: 'Mũi tắc, khó thở hoặc chảy nước mũi liên tục.' },
      { id: 'ngu-ngay', name: 'Ngủ ngáy', description: 'Phát ra tiếng ngáy khi ngủ, đôi khi ngưng thở thoáng qua.' },
      {
        id: 'tien-su-viem-tai-giua-hoac-viem-xoang',
        name: 'Tiền sử viêm tai giữa hoặc viêm xoang',
        description: 'Đã từng bị viêm tai/xoang, dễ tái phát các triệu chứng tai mũi họng.'
      },
      {
        id: 'amidan-to',
        name: 'Amidan to',
        description: 'Amiđan phì đại gây ngáy, nghẹt, nuốt khó; cần khám để đánh giá mức độ.'
      },
      {
        id: 'chay-mui-keo-dai',
        name: 'Chảy mũi kéo dài',
        description: 'Sổ mũi >10–14 ngày, có thể do viêm xoang/dị ứng.'
      },
      {
        id: 'nghet-mui-keo-dai',
        name: 'Nghẹt mũi kéo dài',
        description: 'Nghẹt mũi dai dẳng ảnh hưởng ngủ và ăn; nên tầm soát dị ứng/viêm mũi xoang.'
      },
      {
        id: 'dau-tai',
        name: 'Đau tai',
        description: 'Cơn đau trong tai, có thể kèm sốt/ho; thường liên quan viêm tai giữa.'
      },
      {
        id: 'chay-mu-tai',
        name: 'Chảy mủ tai',
        description: 'Dịch mủ chảy từ tai gợi ý nhiễm trùng tai giữa thủng màng nhĩ, cần khám sớm.'
      },
      {
        id: 'dau-dau-keo-dai',
        name: 'Đau đầu kéo dài',
        description: 'Đau đầu dai dẳng nhiều tuần; cần loại trừ thị lực, căng thẳng, viêm.'
      },
      {
        id: 'chay-mau-cam',
        name: 'Chảy máu cam',
        description: 'Triệu chứng cần được bác sĩ đánh giá để xác định nguyên nhân và hướng xử trí phù hợp.'
      },
      {
        id: 'diec',
        name: 'Điếc',
        description: 'Mất thính lực một phần hoặc hoàn toàn; cần đo thính lực và can thiệp sớm.'
      }
    ],
    value: 'tai-mui-hong'
  },
  {
    label: 'Tâm lý',
    symptoms: [
      {
        name: 'Chậm nói',
        id: 'cham-noi',
        description: 'Trẻ nói muộn so với mốc tuổi, vốn từ ít; cần sàng lọc thính lực và phát triển ngôn ngữ sớm.'
      },
      {
        name: 'Tăng động',
        id: 'tang-dong',
        description: 'Trẻ hiếu động quá mức, khó ngồi yên, chuyển hoạt động liên tục và dễ xao nhãng.'
      },
      {
        name: 'Không tập trung',
        id: 'khong-tap-trung',
        description: 'Khó duy trì chú ý vào một việc trong thời gian phù hợp lứa tuổi.'
      },
      {
        name: 'Hành vi bất thường',
        id: 'hanh-vi-bat-thuong',
        description: 'Hành vi khác thường kéo dài (la hét, gây hấn, thu mình…) ảnh hưởng sinh hoạt hằng ngày.'
      }
    ],
    value: 'tam-ly'
  },
  {
    label: 'Dinh dưỡng',
    symptoms: [
      {
        id: 'bieng-an',
        name: 'Biếng ăn',
        description: 'Ăn ít hơn nhu cầu, hay bỏ bữa, kéo dài làm chậm tăng cân và thiếu vi chất.'
      },
      { id: 'kem-an', name: 'Kém ăn', description: 'Ăn ít, chọn lọc thực phẩm; dễ thiếu chất nếu kéo dài.' },
      { id: 'cham-tang-can', name: 'Chậm tăng cân', description: 'Cân nặng lên chậm hơn biểu đồ tăng trưởng.' },
      {
        id: 'suy-dinh-duong',
        name: 'Suy dinh dưỡng',
        description: 'Cân nặng/chiều cao thấp hơn chuẩn tuổi do thiếu năng lượng kéo dài.'
      },
      {
        id: 'thua-can',
        name: 'Thừa cân',
        description: 'Cân nặng vượt chuẩn theo BMI theo tuổi; cần điều chỉnh ăn uống và vận động.'
      },
      {
        id: 'beo-phi',
        name: 'Béo phì',
        description: 'Thừa mỡ cơ thể rõ; nguy cơ rối loạn chuyển hóa, cần kế hoạch dinh dưỡng vận động.'
      }
    ],
    value: 'dinh-duong'
  },
  {
    label: 'Hô hấp - Suyễn',
    symptoms: [
      {
        id: 'kho-khe',
        name: 'Khò khè',
        description: 'Âm thở rít khi thở ra do hẹp đường thở; theo dõi sát ở trẻ nhỏ.'
      },
      {
        id: 'ho-keo-dai-suyen',
        name: 'Ho kéo dài',
        description: 'Ho >4 tuần; cần tầm soát hen, dị ứng, viêm mũi xoang hay ho gà.'
      },
      {
        id: 'kho-tho-suyen',
        name: 'Khó thở',
        description: 'Cảm giác thiếu hơi, thở nhanh; là dấu hiệu cảnh báo cần khám sớm.'
      }
    ],
    value: 'ho-hap--suyen'
  },
  {
    label: 'Âm Ngữ Trị Liệu',
    symptoms: [
      {
        name: 'Khó khăn về ngôn ngữ',
        id: 'kho-khan-ve-ngon-ngu',
        description:
          'Khó khăn về ngôn ngữ, giao tiếp không lời và có lời, phát âm, nghe, chơi đùa, chậm phát triển vận động, thực hiện các hoạt động sinh hoạt hằng ngày khó khăn.'
      }
    ],
    value: 'am-ngu-tri-lieu'
  },
  {
    label: 'Chỉnh hình',
    symptoms: [
      {
        name: 'Bàn chân bẹt',
        id: 'ban-chan-bet',
        description:
          'Bàn chân bẹt; Chân cong (vòng kiềng), thừa ngón, dính ngón tay/chân; Ngực lõm, ngực gồ, gù, vẹo cột sống, đau khớp háng, gãy xương do té, thay băng bó bột'
      }
    ],
    value: 'chinh-hinh'
  },
  {
    label: 'Dị ứng',
    symptoms: [
      {
        id: 'noi-me-day',
        name: 'Nổi mề đay',
        description: 'Nổi mề đay, viêm mũi dị ứng kéo dài; test tìm dị nguyên.'
      }
    ],
    value: 'di-ung'
  },
  {
    label: 'Mắt',
    symptoms: [
      {
        id: 'mat-nhin-mo',
        name: 'Mắt nhìn mờ',
        description: 'Mắt nhìn mờ / Đau / Cộm ngứa / Đỏ mắt / Lẹo...'
      }
    ],
    value: 'mat'
  }
];
