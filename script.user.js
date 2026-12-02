// ==UserScript==
// @name         YMusic Anti-Paywall
// @namespace    http://tampermonkey.net/
// @version      2026-12-02
// @description  Убирает пэй-волл на фаворитах и фиксит скроллинг
// @author       You
// @match        https://music.yandex.ru/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=yandex.ru
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    function blockFn() {
        const banners = document.querySelectorAll('[data-floating-ui-portal]');
        if (banners.length <= 0) {
            return;
        }

        for (const banner of banners) {
            banner.remove();
        }
    }

    setInterval(blockFn, 2000);

    const og = window.addEventListener;
    window.addEventListener = (a1, a2) => {
        if (a1 === 'wheel') {
            return;
        }

        og(a1, a2);
    };
})();
