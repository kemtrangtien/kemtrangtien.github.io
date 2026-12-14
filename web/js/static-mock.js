/* Static Frontend Mock Handler (No Backend) */
(function ($) {
    if (typeof window.shop !== 'undefined') {
        window.shop.ajax_popup = function (url, method, param, callback, dataType, option) {
            var res = {
                error: 0,
                code: [],
                message: 'Cảm ơn bạn! Thông tin của bạn đã được ghi nhận (Chế độ web tĩnh).',
                data: param || {}
            };
            if (typeof callback === 'function') {
                callback(res);
            } else if (typeof Swal !== 'undefined') {
                Swal.fire({
                    type: 'success',
                    title: 'Gửi thông tin thành công',
                    text: res.message
                });
            } else {
                alert(res.message);
            }
        };
    }

    $(document).ready(function () {
        // Prevent search forms from leaving the static site
        $('form[action*="kemtrangtien.vn"]').on('submit', function (e) {
            e.preventDefault();
            var q = $(this).find('input').first().val() || '';
            var msg = q.trim()
                ? 'Bạn đã tìm kiếm: "' + q.trim() + '" (Tính năng tìm kiếm chỉ hiển thị demo ở bản web tĩnh).'
                : 'Vui lòng nhập từ khóa tìm kiếm.';
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    type: q.trim() ? 'info' : 'warning',
                    title: 'Tìm kiếm (Demo tĩnh)',
                    text: msg
                });
            } else {
                alert(msg);
            }
        });
    });
})(jQuery);
