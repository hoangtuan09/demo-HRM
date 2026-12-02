/* Menu điều hướng dùng chung — cấu trúc theo menu thật của app (HRM-PMC/Views/Shared/_Menu.cshtml).
   Mỗi trang chỉ cần <aside id="app-sidebar" data-mode="fixed|flow" data-old-w="..."> */
(function () {
  'use strict';
  var NEW_W = 256;
  var cs = document.currentScript;
  var ROOT = new URL('../', cs ? cs.src : location.href).href; // thư mục screens/ (hoặc hom-qua/)

  // L(nhãn, trang|null, [trang liên quan]) = mục lá;  P(nhãn, [con...], icon) = mục cha có menu con.
  // trang = null  → mục có ở app thật nhưng chưa có mockup (hiện mờ, không bấm được).
  function L(t, p, alt, ic) { return { t: t, p: p, alt: alt || [], ic: ic || '' }; }
  function P(t, ch, ic) { return { t: t, ch: ch, ic: ic || '' }; }

  var MENU = [
    { g: 'Hệ thống', items: [
      P('Cấu hình', [
        L('Cấu hình hệ thống', '09-he-thong/cau-hinh-he-thong.html', ['03-nhan-su/thong-tin-don-vi.html', '05-luong/tham-so-luong.html', '08-danh-muc/tham-so-nhom-chuc-vu.html']),
        L('Khai báo người dùng', '09-he-thong/phan-quyen-nguoi-dung.html'),
        P('Dữ liệu', [
          L('Nhập dữ liệu từ Excel', '09-he-thong/nhap-du-lieu-excel.html'),
          L('Xuất dữ liệu ra Excel', null)
        ]),
        P('Nhật ký', [
          L('Báo cáo đổi ca', '07-bao-cao/bao-cao-doi-ca.html', ['09-he-thong/nhat-ky-doi-ca-phong-ban.html', '09-he-thong/nhat-ky-doi-ca-nhan-su.html']),
          L('Đổi mã nhân sự', '09-he-thong/nhat-ky-doi-ma-nhan-su.html'),
          L('Nhật ký đăng nhập', '09-he-thong/nhat-ky-dang-nhap.html'),
          L('Nhật ký dữ liệu', '09-he-thong/nhat-ky-chinh-sua-du-lieu.html')
        ])
      ], 'settings'),
      P('Danh mục', [
        P('Danh mục Công việc', [
          L('Chức vụ', '08-danh-muc/chuc-vu.html'),
          L('Nhóm dự án', '08-danh-muc/nhom-du-an.html'),
          L('Nghề nghiệp', '08-danh-muc/nghe-nghiep.html'),
          L('Làm thêm giờ', '08-danh-muc/loai-lam-them.html')
        ]),
        P('Danh mục Đào tạo', [
          L('Hệ đào tạo', '08-danh-muc/he-dao-tao.html'), L('Trường đào tạo', '08-danh-muc/truong-dao-tao.html'), L('Học vấn', '08-danh-muc/hoc-van.html'), L('Học vị', '08-danh-muc/hoc-vi.html'), L('Loại bằng', '08-danh-muc/loai-bang.html'),
          L('Chuyên ngành', '08-danh-muc/chuyen-nganh.html'), L('Chứng chỉ', '08-danh-muc/chung-chi.html'), L('Ngoại ngữ', '08-danh-muc/ngoai-ngu.html'), L('Xếp loại đào tạo', '08-danh-muc/xep-loai-dao-tao.html')
        ]),
        P('Danh mục Địa lý', [
          L('Quốc gia', '08-danh-muc/quoc-gia.html'),
          L('Khu vực', '08-danh-muc/khu-vuc.html'),
          L('Địa lý', '08-danh-muc/dia-ly-hanh-chinh.html'),
          L('Bệnh viện', '08-danh-muc/benh-vien.html'),
          L('Ngân hàng', '08-danh-muc/ngan-hang.html')
        ]),
        P('Tôn giáo, Chính trị', [
          L('Đối tượng', '08-danh-muc/doi-tuong.html'), L('Chính trị', '08-danh-muc/chinh-tri.html'), L('Dân tộc', '08-danh-muc/dan-toc.html'), L('Tôn giáo', '08-danh-muc/ton-giao.html'), L('Quan hệ', '08-danh-muc/quan-he.html')
        ]),
        P('Hợp đồng, Quyết định', [
          L('Hợp đồng lao động', '08-danh-muc/hop-dong-lao-dong.html'),
          L('Loại quyết định', '08-danh-muc/loai-quyet-dinh.html'),
          L('Cấp quyết định', '08-danh-muc/cap-quyet-dinh.html'),
          L('Ngạch lương', '08-danh-muc/ngach-bac-luong.html')
        ])
      ], 'menu'),
      P('Sơ đồ tổ chức', [
        L('Công ty', '08-danh-muc/cong-ty.html'),
        L('Chi nhánh', '08-danh-muc/chi-nhanh.html'),
        L('Phòng ban/Dự án', '08-danh-muc/phong-ban-du-an.html'),
        L('Bộ phận', '03-nhan-su/co-cau-to-chuc.html'),
        L('Định biên', '03-nhan-su/dinh-bien-nhan-su.html')
      ], 'account_tree'),
      L('Thông báo', '09-he-thong/quan-ly-thong-bao.html', [], 'sms')
    ] },
    { g: 'Nhân sự', items: [
      L('Tra cứu', '03-nhan-su/danh-sach-nhan-su.html', ['03-nhan-su/ho-so-nhan-su-A-ly-lich.html', '03-nhan-su/ho-so-nhan-su-B-tab-doc-tuong-tac.html', '03-nhan-su/ho-so-nhan-su-C-all-in-one.html'], 'search'),
      P('Quyết định', [
        L('Thử thách', '03-nhan-su/thu-thach-thu-viec.html'),
        L('QĐ nghỉ việc, nghỉ hưu', '03-nhan-su/danh-sach-quyet-dinh.html#nv'),
        L('Quyết định điều chuyển', '03-nhan-su/danh-sach-quyet-dinh.html#dd'),
        L('QĐ bổ nhiệm, miễn nhiệm', '03-nhan-su/danh-sach-quyet-dinh.html#bn'),
        L('Quyết định điều chỉnh lương', '03-nhan-su/danh-sach-quyet-dinh.html#dcl'),
        L('Quyết định khen thưởng', '03-nhan-su/danh-sach-quyet-dinh.html#kt'),
        L('Quyết định kỷ luật', '03-nhan-su/danh-sach-quyet-dinh.html#kl'),
        L('Quyết định thưởng NSLD', '03-nhan-su/danh-sach-quyet-dinh.html#nsld'),
        L('Nhân sự nghỉ việc', '03-nhan-su/nghi-viec-ban-giao.html')
      ], 'description'),
      P('Hợp đồng lao động', [
        L('Hợp đồng thử việc', '03-nhan-su/hop-dong-lao-dong.html#tv'),
        L('Hợp đồng thời hạn', '03-nhan-su/hop-dong-lao-dong.html#th'),
        L('Hợp đồng không thời hạn', '03-nhan-su/hop-dong-lao-dong.html#kth'),
        L('Phụ lục hợp đồng', '03-nhan-su/hop-dong-lao-dong.html#pl')
      ], 'contact_page'),
      P('Đơn xin nghỉ', [
        L('Đăng ký nghỉ', '04-cham-cong/dang-ky-nghi-phep.html'),
        L('Nghỉ sinh', '03-nhan-su/nghi-sinh-thai-san.html')
      ], 'edit_square'),
      P('Tuyển dụng', [
        L('Kênh tuyển dụng', null),
        L('Nguồn tuyển dụng', null),
        L('Kế hoạch tuyển dụng', '06-tuyen-dung-dao-tao/ke-hoach-tuyen-dung.html'),
        L('Hồ sơ tuyển dụng', '06-tuyen-dung-dao-tao/ho-so-ung-vien-pipeline.html'),
        L('Báo cáo tuyển dụng', '07-bao-cao/bao-cao-ho-so-tuyen-dung.html')
      ], 'assignment_ind'),
      P('Đào tạo', [
        L('DM Chức danh', '08-danh-muc/chuc-danh.html'),
        L('DM Khóa học', '06-tuyen-dung-dao-tao/danh-muc-khoa-dao-tao.html'),
        L('DM Giảng viên', '06-tuyen-dung-dao-tao/danh-muc-giang-vien.html'),
        P('Các danh mục khác', [
          L('Nhân sự đăng ký đào tạo', '06-tuyen-dung-dao-tao/dang-ky-xet-duyet-dao-tao.html'),
          L('DM Nội dung đào tạo', '06-tuyen-dung-dao-tao/khung-dao-tao-theo-chuc-danh.html')
        ]),
        P('Quản lí lớp học - khóa học', [
          L('Thông báo', '06-tuyen-dung-dao-tao/thong-bao-chieu-sinh.html'),
          L('Lớp đào tạo', '06-tuyen-dung-dao-tao/lop-dao-tao.html'),
          L('Lịch học', '06-tuyen-dung-dao-tao/lich-dao-tao.html'),
          L('Học viên', '07-bao-cao/tra-cuu-hoc-vien.html'),
          L('Tài liệu bài giảng', '06-tuyen-dung-dao-tao/danh-muc-tai-lieu-dao-tao.html'),
          L('Video bài giảng', '06-tuyen-dung-dao-tao/danh-muc-video-dao-tao.html')
        ]),
        L('Quản lí Văn bằng,CC,CN', '06-tuyen-dung-dao-tao/danh-muc-chung-chi-dao-tao.html'),
        P('Thống kê tra cứu', [
          L('Nhân sự chưa tham gia ĐT', '07-bao-cao/ns-chua-tham-gia-dao-tao.html'),
          L('Nhân sự đã có chứng chỉ', '07-bao-cao/da-co-chung-chi.html'),
          L('Nhân sự hết hạn chứng chỉ', '07-bao-cao/het-han-chung-chi.html')
        ])
      ], 'school'),
      P('Báo cáo', [
        L('Diễn biến nhân sự', '07-bao-cao/dien-bien-nhan-su.html'),
        L('Thống kê tỷ lệ nhân sự', '07-bao-cao/thong-ke-ty-le-nhan-su.html'),
        L('Danh sách nhân sự mới', '07-bao-cao/nhan-su-moi.html'),
        L('Danh sách hết hạn hợp đồng', '07-bao-cao/het-han-hop-dong.html'),
        L('Danh sách nhân sự nghỉ việc', '07-bao-cao/nhan-su-nghi-viec.html'),
        L('Danh sách nhân sự sinh nhật', '07-bao-cao/sinh-nhat.html'),
        L('Danh sách quan hệ vợ chồng', '07-bao-cao/quan-he-vo-chong.html'),
        L('Danh sách tình trạng hôn nhân', '07-bao-cao/tinh-trang-hon-nhan.html'),
        L('Danh sách con nhân sự', '07-bao-cao/con-nhan-vien.html'),
        L('Nhân sự hết thử việc chưa ký HĐ', '07-bao-cao/het-thu-viec-chua-ky-hd.html'),
        L('Báo cáo tổng hợp nghỉ phép năm', '07-bao-cao/tong-hop-nghi-phep-nam.html')
      ], 'assessment'),
      P('Bảo hiểm xã hội', [
        L('Báo cáo BHXH', '07-bao-cao/bao-hiem-xa-hoi.html', ['07-bao-cao/het-han-bhyt.html']),
        L('Báo tăng BHXH', '07-bao-cao/bao-tang-bhxh.html'),
        L('Báo giảm BHXH', '07-bao-cao/bao-giam-bhxh.html'),
        L('Nhật ký tăng/giảm BHXH', '07-bao-cao/nhat-ky-tang-giam-bhxh.html')
      ], 'local_hospital')
    ] },
    { g: 'Chấm công', items: [
      P('Ca làm việc', [
        L('Khai báo ca', '08-danh-muc/ca-lam-viec.html'),
        L('Phân ca làm việc', '04-cham-cong/phan-ca.html', ['04-cham-cong/gan-ca-lam-viec.html']),
        L('Địa điểm làm việc', '08-danh-muc/dia-diem-lam-viec.html'),
        L('Gán điểm làm việc', '04-cham-cong/gan-dia-diem-lam-viec.html'),
        L('Nhập chấm công thủ công', '04-cham-cong/cham-cong-thu-cong.html')
      ], 'today'),
      L('Làm thêm giờ', '04-cham-cong/lam-them-gio-ot.html', [], 'edit_calendar'),
      P('Báo cáo chấm công', [
        L('Tổng hợp nhân sự đi muộn', '07-bao-cao/nhan-su-di-muon.html'),
        L('Tổng hợp chấm công tháng', '07-bao-cao/tong-hop-cham-cong-thang.html'),
        L('Tổng hợp chấm công năm', '07-bao-cao/tong-hop-cham-cong-nam.html')
      ], 'assessment')
    ] },
    { g: 'Tiền lương', items: [
      L('Tổng hợp chi phí', '05-luong/tong-hop-chi-phi.html', [], 'event_available'),
      P('Bảng lương', [
        L('Thông tin lương', '05-luong/thong-tin-luong-ngach-bac.html'),
        L('Giảm trừ gia cảnh', '05-luong/giam-tru-gia-canh.html'),
        L('Tính lương tháng', '05-luong/bang-tinh-luong-thang.html', ['08-danh-muc/danh-muc-bang-luong.html']),
        L('In bảng lương', '05-luong/in-phieu-luong.html')
      ], 'request_quote'),
      P('Báo cáo', [
        L('Tổng hợp lương tháng', '07-bao-cao/tong-hop-luong-thang.html'),
        L('Tổng hợp lương năm', '07-bao-cao/tong-hop-luong-nam.html'),
        L('Biểu thuế TNCN (Mẫu 1)', '07-bao-cao/thue-tncn-mau-1.html'),
        L('Biểu thuế TNCN (Mẫu 2)', '07-bao-cao/thue-tncn-mau-2.html'),
        L('Chuyển khoản hoặc tiền mặt', '07-bao-cao/chuyen-khoan-tien-mat.html')
      ], 'assessment')
    ] },
    { g: 'Xét duyệt', items: [
      P('Nhân sự', [
        L('Thông tin nhân sự', '03-nhan-su/xet-duyet-thong-tin-nhan-su.html'),
        L('Quan hệ nhân sự', '03-nhan-su/xet-duyet-quan-he-nhan-su.html'),
        L('Đề nghị', '03-nhan-su/tra-cuu-de-nghi.html'),
        L('Đổi ca', '03-nhan-su/xet-duyet-doi-ca.html')
      ], 'fact_check')
    ] }
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function safe(fn, dflt) { try { return fn(); } catch (e) { return dflt; } }

  var curPath = decodeURIComponent(location.pathname).replace(/\\/g, '/');
  function matches(it) {
    var all = [it.p].concat(it.alt || []);
    for (var i = 0; i < all.length; i++) {
      if (!all[i]) continue;
      var parts = all[i].split('#'), file = parts[0], frag = parts[1];
      if (curPath.slice(-file.length) !== file) continue;
      if (!frag) return true;
      var cur = (location.hash || '').slice(1);
      if (frag === cur || (!cur && (frag === 'dd' || frag === 'tv'))) return true;
    }
    return false;
  }

  window.addEventListener('hashchange', function () { location.reload(); });

  function ensureFonts() {
    function add(href) {
      if (document.querySelector('link[data-hrm-font="' + href + '"]')) return;
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.setAttribute('data-hrm-font', href); document.head.appendChild(l);
    }
    add('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');
    add('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap');
  }

  function build(sb) {
    var saved = safe(function () { return JSON.parse(localStorage.getItem('hrm-nav-open') || '{}'); }, {});
    var activeFound = false;

    // đánh dấu mục đang xem (chỉ MỘT mục: mục đầu tiên khớp) + các cha chứa nó
    function mark(items) {
      var has = false;
      items.forEach(function (it) {
        if (it.ch) { it.hasActive = mark(it.ch); if (it.hasActive) has = true; }
        else if (!activeFound && it.p && matches(it)) { it.active = true; activeFound = true; has = true; }
      });
      return has;
    }
    MENU.forEach(function (g) { g.hasActive = mark(g.items); });

    function node(it, level, key) {
      var ic = level === 0 ? '<span class="ic" aria-hidden="true">' + esc(it.ic || it.i || 'circle') + '</span>' : '';
      if (it.ch) {
        var k = key + '/' + it.t, open = it.hasActive || saved[k] === true;
        return '<div class="sb-node' + (open ? ' open' : '') + (it.hasActive ? ' has-active' : '') + '" data-k="' + esc(k) + '">' +
          '<button type="button" class="sb-row lv' + level + '" aria-expanded="' + open + '">' + ic + '<span class="tx">' + esc(it.t) + '</span><span class="caret" aria-hidden="true">arrow_drop_down</span></button>' +
          '<div class="sb-sub">' + it.ch.map(function (c) { return node(c, level + 1, k); }).join('') + '</div></div>';
      }
      if (!it.p) return '<span class="sb-link lv' + level + ' disabled" title="Có ở app thật — chưa có mockup">' + ic + '<span class="tx">' + esc(it.t) + '</span></span>';
      return '<a class="sb-link lv' + level + (it.active ? ' active' : '') + '" href="' + ROOT + it.p + '"' + (it.active ? ' aria-current="page"' : '') + '>' + ic + '<span class="tx">' + esc(it.t) + '</span></a>';
    }

    var html = '<a class="sb-brand" href="' + ROOT + '02-dashboard/tong-quan-A.html" title="Trang chủ">' +
      '<img alt="HRM" src="' + ROOT + 'shared/logo.png" style="height:38px"><span><b>HRM</b><small>Quản trị Nhân sự</small></span></a>' +
      '<div class="sb-scroll"><nav aria-label="Menu chính">';
    MENU.forEach(function (g, gi) {
      if (gi) html += '<hr class="sb-hr">';
      html += '<div class="sb-gh">' + esc(g.g) + '</div>' + g.items.map(function (it) { return node(it, 0, g.g); }).join('');
    });
    html += '</nav></div><div class="sb-foot">' +
      '<a class="sb-link" href="' + ROOT + 'index.html"><span class="ic" aria-hidden="true">apps</span><span class="tx">Thư viện màn hình</span></a>' +
      '<a class="sb-link" href="' + ROOT + '01-dang-nhap/dang-nhap-A-panel-brand.html"><span class="ic" aria-hidden="true">logout</span><span class="tx">Đăng xuất</span></a></div>';
    sb.innerHTML = html;

    sb.addEventListener('click', function (e) {
      var row = e.target.closest ? e.target.closest('.sb-row') : null;
      if (!row) return;
      var nd = row.parentNode, open = nd.classList.toggle('open');
      row.setAttribute('aria-expanded', String(open));
      var st = safe(function () { return JSON.parse(localStorage.getItem('hrm-nav-open') || '{}'); }, {});
      st[nd.getAttribute('data-k')] = open;
      safe(function () { localStorage.setItem('hrm-nav-open', JSON.stringify(st)); });
    });

    var sc = sb.querySelector('.sb-scroll'), act = sb.querySelector('.sb-link.active');
    var y = safe(function () { return parseInt(sessionStorage.getItem('hrm-nav-scroll'), 10); }, NaN);
    if (!isNaN(y)) sc.scrollTop = y;
    if (act) { var r = act.getBoundingClientRect(), sr = sc.getBoundingClientRect(); if (r.top < sr.top || r.bottom > sr.bottom) sc.scrollTop = act.offsetTop - sc.clientHeight / 2; }
    sc.addEventListener('scroll', function () { safe(function () { sessionStorage.setItem('hrm-nav-scroll', String(sc.scrollTop)); }); });
    sb.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) safe(function () { sessionStorage.setItem('hrm-nav-scroll', String(sc.scrollTop)); }); });
  }

  // Dời lề nội dung/header từ độ rộng sidebar cũ sang 256px (chỉ khi khác nhau)
  function shiftOffsets(sb, oldW) {
    if (!oldW || oldW === NEW_W) return;
    var all = document.body.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el === sb || sb.contains(el)) continue;
      var s = getComputedStyle(el);
      if (s.position === 'fixed' && Math.abs(parseFloat(s.left) - oldW) < 1.5 && s.left !== 'auto') el.style.left = NEW_W + 'px';
      else if (Math.abs(parseFloat(s.marginLeft) - oldW) < 1.5) el.style.marginLeft = NEW_W + 'px';
      else if (Math.abs(parseFloat(s.paddingLeft) - oldW) < 1.5 && el.getBoundingClientRect().width > 500) el.style.paddingLeft = NEW_W + 'px';
    }
  }

  // Bảng nhiều cột: đảm bảo có vùng cuộn ngang & độ rộng tối thiểu để cột không bị ép/cắt
  function fixTables() {
    var main = document.querySelector('main') || document.body;
    var tables = main.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      var t = tables[i];
      if (t.closest('#app-sidebar') || t.getAttribute('data-fixed')) continue;
      var headRow = t.querySelector('thead tr:last-child') || t.rows[0];
      var cols = headRow ? headRow.children.length : 0;
      if (cols < 6) continue;
      t.setAttribute('data-fixed', '1');
      var need = cols * 128;
      if (t.getBoundingClientRect().width < need - 4) t.style.minWidth = need + 'px';
      // tìm vùng cuộn ngang gần nhất; nếu bị overflow hidden thì mở thành auto
      var p = t.parentElement, scroller = null, guard = 0;
      while (p && p !== main && guard++ < 8) {
        var ox = getComputedStyle(p).overflowX;
        if (ox === 'auto' || ox === 'scroll') { scroller = p; break; }
        if (ox === 'hidden' || ox === 'clip') { p.style.overflowX = 'auto'; scroller = p; break; }
        p = p.parentElement;
      }
      if (!scroller) {
        var wrap = document.createElement('div');
        wrap.style.overflowX = 'auto'; wrap.style.maxWidth = '100%';
        t.parentNode.insertBefore(wrap, t); wrap.appendChild(t);
      }
    }
  }

  // Nội dung dính sát header cố định -> chừa khoảng thở 20px
  function fixTopGap() {
    var hdr = document.querySelector('header.fixed, header[class*="fixed"]');
    var main = document.querySelector('main');
    if (!hdr || !main || getComputedStyle(hdr).position !== 'fixed') return;
    var hb = hdr.getBoundingClientRect().bottom, first = null;
    for (var c = main.firstElementChild; c; c = c.nextElementSibling) {
      var pos = getComputedStyle(c).position;
      if (c.getBoundingClientRect().height > 0 && pos !== 'fixed' && pos !== 'absolute') { first = c; break; }
    }
    if (!first) return;
    var gap = first.getBoundingClientRect().top - hb;
    if (gap < 14 && !main.getAttribute('data-gap-fixed')) {
      main.setAttribute('data-gap-fixed', '1');
      main.style.paddingTop = ((parseFloat(getComputedStyle(main).paddingTop) || 0) + (20 - Math.max(gap, 0))) + 'px';
    }
  }

  // Hàng tiêu đề trang có nhiều nút: cho phép xuống dòng, tránh tiêu đề bị ép thành cột hẹp
  function fixHeaderRow() {
    var h1 = document.querySelector('main h1');
    if (!h1) return;
    var node = h1, titleChild = null, row = null;
    for (var i = 0; i < 6 && node.parentElement; i++) {
      var p = node.parentElement, cs = getComputedStyle(p);
      if (cs.display === 'flex' && cs.flexDirection === 'row' && p.children.length >= 2) {
        var others = Array.prototype.filter.call(p.children, function (c) { return c !== node && !c.contains(h1); });
        var hasBtns = others.some(function (c) { return c.querySelectorAll('button, a').length >= 2 || c.tagName === 'BUTTON'; });
        if (hasBtns) { row = p; titleChild = node; break; }
      }
      node = p;
      if (node.tagName === 'MAIN') break;
    }
    if (!row) return;
    row.style.flexWrap = 'wrap';
    titleChild.style.flex = '1 1 440px';
    titleChild.style.minWidth = '320px';
  }

  function burger(sb) {
    if (sb.getAttribute('data-mode') !== 'fixed') return;
    var b = document.createElement('button');
    b.id = 'sb-burger'; b.type = 'button'; b.setAttribute('aria-label', 'Mở menu'); b.textContent = 'menu';
    b.addEventListener('click', function () { sb.classList.toggle('open'); });
    document.body.appendChild(b);
    document.addEventListener('click', function (e) { if (sb.classList.contains('open') && !sb.contains(e.target) && e.target !== b) sb.classList.remove('open'); });
  }

  function init() {
    var sb = document.getElementById('app-sidebar');
    if (!sb) return;
    ensureFonts();
    build(sb);
    burger(sb);
    var oldW = parseInt(sb.getAttribute('data-old-w'), 10);
    shiftOffsets(sb, oldW);
    function layoutFixes() { shiftOffsets(sb, oldW); safe(fixTables); safe(fixHeaderRow); safe(fixTopGap); }
    window.addEventListener('load', function () { layoutFixes(); setTimeout(layoutFixes, 700); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
