---
title: Fuente-EN
category: pruebas
description: ''
createdAt: 2026-12-24T21:59:00.000Z
updatedAt: 2026-12-24T21:59:00.000Z
---

<!DOCTYPE html>
<html lang="en-US"
    xmlns:og="http://ogp.me/ns#"
    xmlns:fb="https://www.facebook.com/2008/fbml"


>
    <head>
        <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">
(function() {
    var interactionMarked = false;
    function markFirstInteraction() {
        if (interactionMarked) return;
        if (window.performance && performance.mark) {
            performance.mark("_etsy_mark_measure_first_interaction");
        }
        interactionMarked = true;
        document.removeEventListener("click", markFirstInteraction, {capture: true});
        document.removeEventListener("keydown", markFirstInteraction, {capture: true});
        document.removeEventListener("touchstart", markFirstInteraction, {capture: true});
    }
    document.addEventListener("click", markFirstInteraction, {capture: true});
    document.addEventListener("keydown", markFirstInteraction, {capture: true});
    document.addEventListener("touchstart", markFirstInteraction, {capture: true});
})();
</script>
        <meta charset="utf-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
            <meta http-equiv="content-language" content="en-PE">

        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="pinterest" content="nosearch">

        <meta name="csrf_nonce" content="3:1798149356:DfT85aSL7Sfc8UecvXr4TaBWCvVd:3ec9fb1e9ed747ed6c8ad1d9d2b8ecd0632994747eb232cac6a40b87ededc5b7">
        <meta name="uaid_nonce" content="3:1798149356:S6kSoGNeiVPE6YV3xxeF1cQkCipU:9bcdc4cd9a6f4bd15c613e38ddb62abd6db187ffedac655436045f43c6df460f">

        <meta property="fb:app_id" content="89186614300">

        <meta name="css_dist_path" content="/ac/sasquatch/css/" />
        <meta name="dist" content="202612241798123298" />


        <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">
    !function(e){var r=e.__etsy_logging={};r.errorQueue=[],e.onerror=function(e,o,t,n,s){r.errorQueue.push([e,o,t,n,s])},r.firedEvents=[];r.perf={e:[],t:!1,MARK_MEASURE_PREFIX:"_etsy_mark_measure_",prefixMarkMeasure:function(e){return"_etsy_mark_measure_"+e}},e.PerformanceObserver&&(r.perf.o=new PerformanceObserver((function(e){r.perf.e=r.perf.e.concat(e.getEntries())})),r.perf.o.observe({entryTypes:["element","navigation","longtask","paint","mark","measure","resource","layout-shift"]}));var o=[];r.eventpipe={q:o,logEvent:function(e){o.push(e)},logEventImmediately:function(e){o.push(e)}};var t=!(Object.assign&&Object.values&&Object.fromEntries&&e.Promise&&Promise.prototype.finally&&e.NodeList&&NodeList.prototype.forEach),n=!!e.CefSharp||!!e.__pw_resume,s=!e.PerformanceObserver||!PerformanceObserver.supportedEntryTypes||0===PerformanceObserver.supportedEntryTypes.length,a=!e.navigator||!e.navigator.sendBeacon,p=t||n,u=[];t&&u.push("fp"),s&&u.push("fo"),a&&u.push("fb"),n&&u.push("fg"),r.bots={isBot:p,botCheck:u}}(window);
</script>

        <link rel="stylesheet" href="https://www.etsy.com/dac/site-chrome/components/components.d0d9e79703ec16,web-toolkit-v2/experiments/refresh.7eecf8267323c7,site-chrome/header/header.7eecf8267323c7,__modules__CategoryNav__src__/Views/ButtonMenu/Menu.8c3213f94b115b,__modules__CategoryNav__src__/Views/DropdownMenu/Menu.7eecf8267323c7.css?variant=sasquatch" type="text/css" />
        

        <script>
    //these inline functions are required because transcend, a 3rd party saas company, requires we load airgap.js below
    //via <script src and not in javascript.  To handle the onerror case, it can't import any files.
    //
    //todo: this is from https://stackoverflow.com/questions/5525071/how-to-wait-until-an-element-exists (with updates
    // for prettier) and is duplicated in Transcend-Integration.ts. Ideally we would find a place both
    // files could call.
    function waitForElm(selector) {
        return new Promise((resolve) => {
            if (document.querySelector(selector)) {
                return resolve(document.querySelector(selector));
            }

            const observer = new MutationObserver(() => {
                if (document.querySelector(selector)) {
                    observer.disconnect();
                    resolve(document.querySelector(selector));
                }
            });

            // If you get "parameter 1 is not of type 'Node'" error, see https://stackoverflow.com/a/77855838/492336
            observer.observe(document.body, {
                childList: true,
                subtree: true,
            });
        });
    }
    function retryLoadingAirgap(loadAsync, attemptNumber) {
        var element = document.createElement("script");
        element.type = "text/javascript";
        element.src = "https://transcend-cdn.com/cm/ac71e058-41b7-4026-b482-3d9b8e31a6d0/airgap.js";
        if (loadAsync) {
            element.setAttribute('data-cfasync', true);
            element.async = true;
        }

        element.onerror = (error) => {
            if (attemptNumber < 3) {
                window.__etsy_logging.eventpipe.logEvent({
                        event_name: `transcend_cmp_airgap_preliminary_failure`,
                    airgap_url: 'https://transcend-cdn.com/cm/ac71e058-41b7-4026-b482-3d9b8e31a6d0/airgap.js',
                    airgap_bundle: 'control_bundle',
                    error: error,
                    retryAttempt: attemptNumber,
                    attemptWasAsyncLoad: loadAsync
                });
                retryLoadingAirgap(false, attemptNumber + 1);
            }
            else {
                window.__etsy_logging.eventpipe.logEvent({
                    event_name: `transcend_cmp_airgap_load_failure`,
                    airgap_url: 'https://transcend-cdn.com/cm/ac71e058-41b7-4026-b482-3d9b8e31a6d0/airgap.js',
                    airgap_bundle: 'control_bundle',
                    error: error,
                    retryAttempts: attemptNumber
                });
            }
        }

        var head = document.getElementsByTagName('head')[0];
        head.appendChild(element);
    }

    function handleErrorLoadingAirgap() {
        window.__etsy_logging.eventpipe.logEvent({
            event_name: `transcend_cmp_airgap_preliminary_failure`,
            airgap_url: 'https://transcend-cdn.com/cm/ac71e058-41b7-4026-b482-3d9b8e31a6d0/airgap.js',
            airgap_bundle: 'control_bundle',
            retryAttempt: 1,
            attemptWasAsyncLoad: true
        });

        retryLoadingAirgap(true, 2);
    }
</script>

<script crossorigin data-cfasync="true" data-ui="off" src="https://transcend-cdn.com/cm/ac71e058-41b7-4026-b482-3d9b8e31a6d0/airgap.js" onerror="(function() { handleErrorLoadingAirgap(); })()"  async></script>

        

        <title>Woodworker Gift T-shirt, Carpenter DIY Sweatshirt, Comfort Colors® Apparel - Etsy Peru</title>
        <meta name="description" content="This Gender-Neutral Adult T-shirts item by FoggySnailStudio has 291 favorites from Etsy shoppers. Ships from United States. Listed on Dec 23, 2026">

            <meta name="robots" content="max-image-preview:large">



        

        <meta name="twitter:site" content="@Etsy" value="" /><meta name="twitter:card" content="summary_large_image" value="" /><meta name="twitter:app:name:iphone" content="Etsy" value="" /><meta name="twitter:app:url:iphone" content="etsy://listing/4570646531?ref=TwitterProductCard" value="" /><meta name="twitter:app:id:iphone" content="477128284" value="" /><meta name="twitter:app:name:ipad" content="Etsy" value="" /><meta name="twitter:app:url:ipad" content="etsy://listing/4570646531?ref=TwitterProductCard" value="" /><meta name="twitter:app:id:ipad" content="477128284" value="" /><meta name="twitter:app:name:googleplay" content="Etsy" value="" /><meta name="twitter:app:url:googleplay" content="etsy://listing/4570646531?ref=TwitterProductCard" value="" /><meta name="twitter:app:id:googleplay" content="com.etsy.android" value="" />
<meta property="og:title" content="Woodworker Gift T-shirt, Carpenter DIY Sweatshirt, Comfort Colors® Apparel - Etsy Peru" />
<meta property="og:description" content="This Gender-Neutral Adult T-shirts item by FoggySnailStudio has 291 favorites from Etsy shoppers. Ships from United States. Listed on Dec 23, 2026" />
<meta property="og:type" content="product" /><meta property="og:url" content="https://www.etsy.com/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy?utm_source=OpenGraph&utm_medium=PageTools&utm_campaign=Share" /><meta property="og:image" content="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_1080xN.8536885423_r5bq.jpg" /><meta property="product:price:amount" content="24.00" /><meta property="product:price:currency" content="USD" />

        

        <meta property="al:ios:url" content="etsy://listing/4570646531?ref=applinks_ios" /><meta property="al:ios:app_store_id" content="477128284" /><meta property="al:ios:app_name" content="Etsy" /><meta property="al:android:url" content="etsy://listing/4570646531?ref=applinks_android" /><meta property="al:android:package" content="com.etsy.android" /><meta property="al:android:app_name" content="Etsy" />

        <link rel="preconnect" href="//i.etsystatic.com" crossorigin="anonymous" /><link rel="preconnect" href="//i.etsystatic.com" /><link rel="preconnect" href="//v.etsystatic.com" /><link rel="preconnect" href="//v.etsystatic.com" crossorigin="anonymous" /><link rel="preload" as="image" imagesrcset="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_794xN.8536885423_r5bq.jpg 1x, https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_1588xN.8536885423_r5bq.jpg 2x" fetchpriority="high" />


            <link rel="canonical" href="https://www.etsy.com/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" />
<link rel="alternate" href="https://www.etsy.com/fi-en/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-FI" /><link rel="alternate" href="https://www.etsy.com/au/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-AU" /><link rel="alternate" href="https://www.etsy.com/ca/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-CA" /><link rel="alternate" href="https://www.etsy.com/dk-en/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-DK" /><link rel="alternate" href="https://www.etsy.com/hk-en/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-HK" /><link rel="alternate" href="https://www.etsy.com/ie/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-IE" /><link rel="alternate" href="https://www.etsy.com/il-en/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-IL" /><link rel="alternate" href="https://www.etsy.com/in-en/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-IN" /><link rel="alternate" href="https://www.etsy.com/nz/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-NZ" /><link rel="alternate" href="https://www.etsy.com/no-en/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-NO" /><link rel="alternate" href="https://www.etsy.com/sg-en/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-SG" /><link rel="alternate" href="https://www.etsy.com/uk/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-GB" /><link rel="alternate" href="https://www.etsy.com/de/listing/4570646531/tischler-geschenk-t-shirt-tischler-diy" hreflang="de" /><link rel="alternate" href="https://www.etsy.com/at/listing/4570646531/tischler-geschenk-t-shirt-tischler-diy" hreflang="de-AT" /><link rel="alternate" href="https://www.etsy.com/ch/listing/4570646531/tischler-geschenk-t-shirt-tischler-diy" hreflang="de-CH" /><link rel="alternate" href="https://www.etsy.com/fr/listing/4570646531/t-shirt-cadeau-menuisier-sweat-shirt" hreflang="fr" /><link rel="alternate" href="https://www.etsy.com/ca-fr/listing/4570646531/t-shirt-cadeau-menuisier-sweat-shirt" hreflang="fr-CA" /><link rel="alternate" href="https://www.etsy.com/nl/listing/4570646531/cadeau-t-shirt-schrijnwerker-doe-het" hreflang="nl" /><link rel="alternate" href="https://www.etsy.com/be/listing/4570646531/cadeau-t-shirt-schrijnwerker-doe-het" hreflang="nl-BE" /><link rel="alternate" href="https://www.etsy.com/it/listing/4570646531/maglietta-regalo-per-falegnami-felpa-fai" hreflang="it" /><link rel="alternate" href="https://www.etsy.com/es/listing/4570646531/camiseta-de-regalo-para-carpinteros" hreflang="es" /><link rel="alternate" href="https://www.etsy.com/mx/listing/4570646531/camiseta-de-regalo-para-carpinteros" hreflang="es-MX" /><link rel="alternate" href="https://www.etsy.com/jp/listing/4570646531/mu-gng-zhi-ren-xiangkegifutotshatsu-da" hreflang="ja" /><link rel="alternate" href="https://www.etsy.com/pl/listing/4570646531/koszulka-z-nadrukiem-prezent-dla" hreflang="pl" /><link rel="alternate" href="https://www.etsy.com/pt/listing/4570646531/camiseta-para-marceneiro-moletom-para" hreflang="pt" /><link rel="alternate" href="https://www.etsy.com/se/listing/4570646531/snickare-gava-t-shirt-snickare-gor-det" hreflang="sv" /><link rel="alternate" href="https://www.etsy.com/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="x-default" /><link rel="alternate" href="https://www.etsy.com/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy" hreflang="en-US" />

        <link rel="shortcut icon" href="/favicon.ico?v1" /><link rel="icon" href="/images/favicon-32x32.png" type="image/png" sizes="32x32" /><link rel="icon" href="/images/favicon-16x16.png" type="image/png" sizes="16x16" /><link rel="apple-touch-icon" href="/apple-touch-icon-180x180.png" sizes="180x180" /><link rel="mask-icon" href="/images/safari-pinned-tab.svg" color="rgb(241, 100, 30)" /><link rel="manifest" href="/site.webmanifest" />
<meta name="apple-mobile-web-app-title" content="Etsy" /><meta name="application-name" content="Etsy" /><meta name="msapplication-TileColor" content="#F1641E" /><meta name="theme-color" content="rgb(255, 255, 255)" />

        <link type="application/opensearchdescription+xml" rel="search" href="/osdd.php" title="Etsy"/>
    </head>
    <body class="ui-toolkit transitional-wide etsy-has-it-design is-responsive no-touch en-US USD PE"
        data-language="en-US"
        data-currency="USD"
        data-region="PE"
        data-clg-theme="refresh"
    >
        <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">
    !function(a,b,c,d,e,f){a.ddjskey=e;a.ddoptions=f||null;var m=b.createElement(c),n=b.getElementsByTagName(c)[0];m.async=1,m.defer=1,m.src=d,n.parentNode.insertBefore(m,n)}(window,document,"script","https://www.etsy.com/include/tags.js", "D013AA612AB2224D03B2318D0F5B19", {
        endpoint:"https://www.etsy.com/include/tags.js",
        ajaxListenerPath: true,
        enableTagEvents: true,
        overrideAbortFetch: true,
        abortAsyncOnChallengeDisplay: true,
        disableAutoRefreshOnCaptchaPassed: false,
        replayAfterChallenge: true
    });

    var DD_BLOCKED_EVENT_NAME = "dd_blocked";
    var DD_RESPONSE_DISPLAYED_EVENT_NAME = "dd_response_displayed";
    var DD_RESPONSE_ERROR_EVENT_NAME = "dd_response_error";
    var DD_RESPONSE_PASSED_EVENT_NAME = "dd_response_passed";
    var DD_RESPONSE_UNLOAD_EVENT_NAME = "dd_response_unload";

    window.addEventListener(DD_RESPONSE_DISPLAYED_EVENT_NAME, function() {
        if (window.Sentry && window.Sentry.setTag) {
            window.Sentry.setTag(DD_RESPONSE_DISPLAYED_EVENT_NAME, true);
        }
    });

    window.addEventListener(DD_BLOCKED_EVENT_NAME, function() {
        if (window.Sentry && window.Sentry.setTag) {
            window.Sentry.setTag(DD_BLOCKED_EVENT_NAME, true);
        }
    });

    window.addEventListener(DD_RESPONSE_ERROR_EVENT_NAME, function() {
        if (window.Sentry && window.Sentry.setTag) {
            window.Sentry.setTag(DD_RESPONSE_ERROR_EVENT_NAME, true);
        }
    });

    window.addEventListener(DD_RESPONSE_PASSED_EVENT_NAME, function(e) {
        if (window.Sentry && window.Sentry.setTag) {
            window.Sentry.setTag(DD_RESPONSE_PASSED_EVENT_NAME, true);
            window.Sentry.setTag("dd_response_type", e.detail && e.detail.responseType ? e.detail.responseType : "unknown");
        }
    });

    window.addEventListener(DD_RESPONSE_UNLOAD_EVENT_NAME, function() {
        if (window.Sentry && window.Sentry.setTag) {
            window.Sentry.setTag(DD_RESPONSE_UNLOAD_EVENT_NAME, true);
        }
    });
</script>

        

        

        <div data-above-header class="wt-z-index-5 wt-position-relative">
            
            

        </div>

        <div data-selector="header-cat-nav-wrapper" data-menu-ui="menubar">
<div id="gnav-header" class=" gnav-header global-nav v2-toolkit-gnav-header wt-z-index-6 wt-sem-bg-elevation-0 wt-position-relative " data-as-version="10_12672349415_19" data-count-ajax data-show-suggested-searches-in-as="1" data-show-gift-card-cta-in-as="1" data-as-personalized="1" data-as-extras="{&amp;quot;expt&amp;quot;:&amp;quot;v8_5&amp;quot;,&amp;quot;lang&amp;quot;:&amp;quot;en-US&amp;quot;,&amp;quot;extras&amp;quot;:[]}" data-gnav-header>
    <header id="gnav-header-inner" class="global-enhancements-header wt-display-flex-xs wt-justify-content-space-between wt-align-items-center wt-width-full wt-body-max-width wt-pl-xs-2 wt-pr-xs-2 wt-pl-lg-6 wt-pr-lg-6 wt-bb-xs wt-bb-lg-none gnav-header-inner wt-pt-lg-2 
        
        
        
        "
        role="banner">

        <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">!function(e){var r=e.__etsy_logging;if(r&&r.perf&&r.perf.prefixMarkMeasure){var n=r.perf.prefixMarkMeasure("logo_render");e.performance&&e.performance.mark&&e.requestAnimationFrame((function(){setTimeout((function(){e.performance.mark(n)}))}))}}(window);</script>
<div class="wt-pb-lg-0 wt-pt-sm-1 wt-pt-lg-0 wt-pr-xs-1 " data-header-logo-container>
    <a href="/?ref=lgo" elementtiming="ux-global-nav">
        <span class="wt-screen-reader-only">Etsy</span>
        <span class="etsy-icon wt-display-block wt-fill-orange wt-nudge-r-3 wt-nudge-t-1 logo-dimensions" id="logo"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 24" aria-hidden="true" focusable="false"><path d="M42.973 23.998C45.006 23.998 46.673 23.321 47.768 22.045 48.89 20.716 49.254 19.386 49.254 16.675V7.739C49.254 7.008 49.254 6.2 49.306 5.627 49.332 5.13 48.889 5.027 48.497 5.184 47.377 5.627 46.412 5.861 45.11 6.148 44.797 6.226 44.667 6.435 44.667 6.67S44.826 7.166 45.32 7.14C46.492 7.088 46.804 7.323 46.804 8.18V13.941C46.621 15.504 45.32 16.833 43.678 16.833 42.192 16.833 41.332 15.843 41.332 13.81V7.738C41.332 7.008 41.358 6.2 41.384 5.627 41.41 5.13 40.994 5.027 40.575 5.184 39.48 5.601 38.568 5.861 37.343 6.148 37.004 6.226 36.873 6.435 36.873 6.67S37.03 7.166 37.525 7.14C38.592 7.088 38.879 7.323 38.879 8.18V14.254C38.879 17.094 40.52 18.37 42.969 18.37 44.482 18.37 46.072 17.51 46.802 15.92V18.033C46.801 19.699 46.462 20.768 45.785 21.576 45.082 22.411 44.17 22.88 42.997 22.88 41.615 22.879 40.86 22.383 40.86 21.654 40.86 21.42 40.938 21.158 40.938 20.794 40.938 20.117 40.468 19.517 39.739 19.517 38.827 19.517 38.385 20.22 38.385 21.03 38.385 22.437 39.922 24 42.97 24M31.3 18.474C34.296 18.474 36.146 16.65 36.146 14.435 36.146 10.032 29.293 11.151 29.293 8.311 29.293 7.216 30.075 6.304 31.508 6.304 32.836 6.304 33.853 6.904 34.399 8.154L34.66 8.754C34.921 9.352 35.65 9.223 35.572 8.623L35.312 6.487C35.26 6.122 35.156 5.965 34.842 5.836 33.852 5.393 32.782 5.184 31.637 5.184 28.823 5.184 27.18 6.931 27.18 9.094 27.18 13.576 34.033 12.404 34.033 15.218 34.033 16.337 33.121 17.328 31.375 17.328 29.863 17.329 28.95 16.704 28.274 15.295L27.884 14.487C27.647 13.99 26.918 14.122 27.023 14.774L27.387 17.119C27.439 17.46 27.57 17.563 27.858 17.694 28.977 18.215 29.89 18.475 31.296 18.475M22.464 18.5C24.262 18.5 25.487 17.562 25.955 15.92 26.14 15.348 25.54 15.009 25.175 15.583 24.679 16.442 23.95 16.807 23.115 16.807 22.048 16.807 21.5 16.024 21.5 14.592V6.696L24.94 6.722C25.33 6.722 25.487 6.357 25.487 6.045 25.487 5.706 25.304 5.419 24.887 5.419L21.5 5.445V3.464C21.5 3.125 21.291 2.968 21.03 2.968A.6.6 0 0 0 20.535 3.228C19.597 4.664 18.97 5.158 17.512 5.705 17.199 5.834 17.016 6.017 17.016 6.252 17.016 6.512 17.146 6.694 17.538 6.694H19.049V14.877C19.049 17.25 20.431 18.5 22.462 18.5M11.806 17.014H7.27C5.863 17.014 5.499 16.65 5.499 15.424V9.692H9.147C10.501 9.691 10.919 10.056 11.387 11.384L11.753 12.454C11.962 13.079 12.794 13.104 12.794 12.376 12.69 10.29 12.69 7.84 12.742 5.756 12.794 5.027 11.959 5.053 11.752 5.678L11.388 6.748C10.918 8.102 10.553 8.52 9.147 8.52H5.499V1.745C5.499 1.38 5.654 1.223 6.046 1.223H11.493C13.083 1.223 13.759 1.665 14.255 3.047L14.855 4.742C15.089 5.419 15.896 5.316 15.896 4.664L15.844.468C15.845.13 15.637 0 15.35 0H.599C.13 0 0 .26 0 .522 0 .782.13 1.017.573 1.069 2.398 1.2 2.71 1.565 2.71 2.633V15.715C2.71 16.705 2.398 17.043.677 17.175.261 17.226.13 17.46.13 17.722S.26 18.244.703 18.244H15.61C15.896 18.244 16.105 18.114 16.105 17.776L16.157 13.58C16.157 12.928 15.35 12.85 15.141 13.502L14.594 15.196C14.15 16.604 13.394 17.021 11.806 17.021"/></svg></span>
    </a>
</div>
            <nav class="wt-hide-xs wt-show-lg">
                <div data-clg-id="WtMenu" class="wt-menu wt-tooltip ge-menu--body-below-trigger wt-tooltip--disabled-touch dropdown-category-menu wt-menu--bottom wt-menu--left" data-wt-menu data-wt-tooltip="true" data-menu-body-below-trigger="true" data-close-on-select="true" data-hide-trigger-on-open="false" data-animate-in="true" data-contain-focus="true" data-open-direction-vert="bottom" data-open-direction-horiz="left" data-open-direction-force="true" data-menu-type="action">
       
        <button
          type="button"
          class="wt-menu__trigger wt-btn wt-btn--transparent header-button wt-mr-xs-1 wt-btn--small"
          aria-haspopup="true"
          aria-expanded="false"
          data-wt-menu-trigger
          data-level="0"
          data-overlay-trigger-selector= "overlay-trigger-ele"
        >
          <span class="etsy-icon wt-mr-xs-1 wt-icon--smaller">
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 18 18">
              <rect x="2" y="8"  width="14" height="2"/>
              <rect x="2" y="13" width="14" height="2"/>
              <rect x="2" y="3"  width="14" height="2"/>
            </svg>
          </span>
          Categories
        </button>

        <div data-neu-spec-placeholder="1" id="neu-spec-bd2c69bf978c5288825b3623782eb9a1">
    <script type="text/json" data-neu-spec-placeholder-data="1">{"spec_name":"Etsy\\Modules\\CategoryNav\\Specs\\DropdownCatNav\\DropdownSubmenu","args":[]}</script>
    <div>
    
        
</div>
</div>

        <span class="ge-menu__body-caret wt-z-index-10 wt-sem-bg-elevation-1 wt-position-absolute wt-bl-xs wt-bt-xs wt-br-xs-none wt-bb-xs-none"></span>

</div>
            </nav>

        <div class="wt-width-full wt-display-flex-xs wt-pr-lg-3 wt-flex-lg-1 order-mobile-tablet-2" data-hamburger-search-container>
            <button
          data-id="hamburger"
          class="wt-btn wt-btn--transparent wt-btn--icon wt-hide-lg
               wt-btn--transparent-flush-left
                    wt-mb-xs-2
               
               wt-mb-lg-0
               header-button"
          aria-controls="mobile-catnav-overlay"
          tab-index="0"
     >
          <span class="wt-screen-reader-only">
                    Browse
          </span>
          <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21.5 16.75A.5.5 0 0 1 22 17.25V18.75A.5.5 0 0 1 21.5 19.25H2.5A.5.5 0 0 1 2 18.75V17.25A.5.5 0 0 1 2.5 16.75zM21.5 10.75A.5.5 0 0 1 22 11.25V12.75A.5.5 0 0 1 21.5 13.25H2.5A.5.5 0 0 1 2 12.75V11.25A.5.5 0 0 1 2.5 10.75zM21.5 4.75A.5.5 0 0 1 22 5.25V6.75A.5.5 0 0 1 21.5 7.25H2.5A.5.5 0 0 1 2 6.75V5.25A.5.5 0 0 1 2.5 4.75z"/></svg></span>
     </button>
            <div class="wt-display-inline-block wt-flex-xs-1 wt-pl-lg-0
            wt-mb-xs-2
        
        wt-mb-lg-0">
    <form id="gnav-search"
          class="global-enhancements-search-nav wt-position-relative wt-display-flex-xs"
          method="GET"
          action="/search.php"
          role="search"
          data-gnav-search
          data-ge-search-clearable
          data-trending-searches="1">

        <label for="global-enhancements-search-query" class="wt-label wt-screen-reader-only">
   Search for items or shops
</label>
<div
    class="search-container"
    data-id="search-bar"
>
    <div
        class="wt-input-btn-group global-enhancements-search-input-btn-group emphasized_search_bar emphasized_search_bar_grey_bg search-bar-container"
        data-id="search-suggestions-trigger"
    >
        <input id="global-enhancements-search-query"
            data-id="search-query"
            data-search-input
            type="text"
            name="search_query"
            class="wt-input wt-input-btn-group__input global-enhancements-search-input-btn-group__input
                    wt-pr-xs-7
                                        
                    "
            placeholder="Search for anything"
            value=""
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            role="combobox"
            aria-autocomplete="both"
            aria-controls="global-enhancements-search-suggestions"
            aria-expanded="false"
        />
        <button type="button" class="wt-btn wt-btn--transparent wt-btn--icon wt-btn--small position-absolute-important wt-position-right wt-z-index-9 wt-animated  wt-animated--is-hidden
            
            search-close-btn-margin-right " data-search-close-btn>
            <span class="wt-screen-reader-only">Clear search</span>
            <span class="wt-icon wt-icon--smaller wt-nudge-t-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.836 3.768A1 1 0 0 1 19.286 3.73L20.27 4.714A1 1 0 0 1 20.232 6.164L13.742 12 20.232 17.836A1 1 0 0 1 20.27 19.286L19.287 20.27A1 1 0 0 1 17.836 20.232L12 13.742 6.165 20.232A1 1 0 0 1 4.713 20.27L3.73 19.287A1 1 0 0 1 3.768 17.836L10.258 12 3.767 6.165A1 1 0 0 1 3.73 4.714L4.713 3.73A1 1 0 0 1 6.165 3.768L12 10.258z"/></svg></span>
        </button>
        <button
            type="submit"
            class="wt-input-btn-group__btn global-enhancements-search-input-btn-group__btn
                
                "
            value="Search"
            aria-label="Search"
        data-id="gnav-search-submit-button">
            
            <span class="wt-icon wt-nudge-b-2 wt-nudge-r-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M10 1.5A8.5 8.5 0 0 1 17.118 14.642L21.555 18.337A2.284 2.284 0 1 1 18.339 21.554L14.643 17.118A8.5 8.5 0 1 1 10 1.5M10 5A5 5 0 1 0 10 15 5 5 0 0 0 10 5"/></svg></span>
        </button>
    </div>
    <div id="global-enhancements-search-suggestions"
        class="global-nav-menu__body
            search-suggestions-container
             wt-width-full wt-max-width-full
            "
         data-id="search-suggestions">
    </div>
</div>

<input id="search-js-router-enabled" type="hidden" value="true" />
<input type="hidden" value="all" name="search_type" id="search-type" />
    </form>
</div>
        </div>

        <a 
    data-selector="skip-to-content-marketplace"
    class="global-enhancements-skip-to-content wt-screen-reader-only wt-focusable" 
    href="#content"
>
    <div id="skip-to-content-wrapper" class="wt-display-flex-xs wt-align-items-center wt-justify-content-center wt-body-max-width wt-width-full wt-height-full wt-position-absolute wt-position-top wt-position-left wt-position-right wt-bg-denim wt-z-index-10">
        <label class="wt-btn wt-btn--transparent wt-btn--light">
            Skip to Content
        </label>
    </div>
</a>

        

        <div
            class="mobile-catnav-wrapper wt-overlay wt-overlay--peek wt-overlay--peek-left wt-p-xs-0"
            data-wt-overlay
            id="mobile-catnav-overlay"
            aria-hidden="true"
            aria-modal="false"
            role="dialog"
            
        >
        </div>

        <div class="wt-flex-shrink-xs-0" data-primary-nav-container>
            <nav aria-label="Main">
    <ul class="wt-display-flex-xs wt-justify-content-space-between wt-list-unstyled wt-m-xs-0 wt-align-items-center">
        <li>
    <button class="wt-btn wt-btn--small wt-btn--transparent wt-mr-xs-1 inline-overlay-trigger signin-header-action select-signin header-button">
        Sign in
    </button>
</li>


<li
    data-favorites-nav-container
    data-ge-nav-menu="favorites"
    data-ge-hover-event-name="gnav_hover_favorites_menu"
>
    <span class="wt-tooltip wt-tooltip--disabled-touch" data-wt-tooltip>
        <a href="https://www.etsy.com/guest/favorites?ref=hdr-fav" class="wt-tooltip__trigger wt-tooltip__trigger--icon-only wt-btn wt-btn--transparent wt-btn--icon reduced-margin-xs header-button"
           data-favorites-nav-link
           aria-labelledby="ge-tooltip-label-favorites">
            <span class="etsy-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.54 4Q19.195 4 20.437 4.76A5.05 5.05 0 0 1 22.338 6.82Q23 8.122 23 9.73C23 10.945 22.735 12 22.214 12.9A8.1 8.1 0 0 1 20.288 15.164C19.528 15.772 18.326 16.5 17 17.35 15.443 18.339 13.576 19.607 12.456 20.905A.614.614 0 0 1 11.545 20.905C10.435 19.615 8.605 18.37 7 17.35 5.674 16.499 4.472 15.772 3.712 15.164A8.1 8.1 0 0 1 1.786 12.901C1.265 12.001 1 10.945 1 9.73Q1.001 8.122 1.661 6.82A5.05 5.05 0 0 1 3.563 4.76Q4.802 4 6.46 4C9.16 4 10.75 5.5 12 7 13.25 5.5 14.745 4 17.54 4"/></svg></span>
        </a>

        <span id="ge-tooltip-label-favorites" role="tooltip" data-favorites-label-tooltip>Favorites</span>
    </span>
</li>

<li 
    data-ge-nav-menu="cart"
    data-ge-hover-event-name="gnav_hover_cart_menu"
>
    <span class="wt-tooltip wt-tooltip--disabled-touch" data-wt-tooltip data-header-cart-button>
        <a aria-label="Cart" href="https://www.etsy.com/cart?ref=hdr-cart" class="wt-tooltip__trigger wt-tooltip__trigger--icon-only wt-btn wt-btn--transparent wt-btn--icon header-button">
            <span class="wt-z-index-1 wt-no-wrap wt-display-none ge-cart-badge wt-badge wt-badge--notificationPrimary wt-badge--small wt-badge--outset-top-right" data-selector="header-cart-count" aria-hidden="true">
                0
            </span>
            <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.75 18.5A1.75 1.75 0 1 1 8.75 22 1.75 1.75 0 0 1 8.75 18.5M17.25 18.5A1.75 1.75 0 1 1 17.25 22 1.75 1.75 0 0 1 17.25 18.5M1.75 1.001 1.96 1.006A3.2 3.2 0 0 1 3.192 1.319Q3.46 1.44 3.705 1.601 3.735 1.62 3.765 1.644L3.832 1.686A4.1 4.1 0 0 1 5.273 3.37L6.025 5H21.563A.5.5 0 0 1 22.059 5.559L21.002 14.539A1.1 1.1 0 0 1 20.037 15.502L7.337 16.968A1.25 1.25 0 0 1 5.977 16.007L3.256 4.222A1.58 1.58 0 0 0 2.644 3.302 3 3 0 0 0 2.359 3.136 1.6 1.6 0 0 0 1.72 3H1.5A.5.5 0 0 1 1 2.5V1.5A.5.5 0 0 1 1.5 1H1.72z"/></svg></span>
        </a>
        <span role="tooltip" aria-hidden="true">Cart</span>
    </span>
</li>
    </ul>
</nav>
        </div>
    </header>

    
</div>

<nav class="wt-hide-xs wt-show-lg category-nav-button-menu">
    <div data-ui="cat-nav" id="desktop-category-topnav" class="cat-nav responsive-disabled v2-toolkit-cat-nav wt-ml-xs-0 wt-mr-xs-0">
        <div class="wt-text-caption wt-position-relative wt-sem-bg-elevation-0 wt-z-index-5 v2-toolkit-cat-nav-tab-bar">
            <div class="wt-body-max-width">
                <ul class="wt-list-unstyled wt-body-max-width wt-display-flex-xs wt-justify-content-center" data-menu-ui="menubar" data-ui="top-nav-category-list">
                      
                      <li class="wt-mr-xs-3">
  <a
    href="/featured/hub/gifts?ref=gift_global_nav"
    class="wt-btn wt-btn--transparent wt-btn--small "
    data-menu-ui="menuitem"
    data-ui="top-nav-category-link"
    
    data-node-id="-10" >
    <span class="wt-display-flex-xs wt-align-items-center">
    
        <span class="wt-icon wt-icon--smaller-xs wt-nudge-r-3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M16.6 2A3.4 3.4 0 0 1 20 5.4V5.5C20 6.48 19.597 7.365 18.948 8H21.5A.5.5 0 0 1 22 8.5V20A2 2 0 0 1 20 22H13.5V9H10.5V22H4A2 2 0 0 1 2 20V8.5A.5.5 0 0 1 2.5 8H5.052A3.5 3.5 0 0 1 4 5.5V5.4A3.4 3.4 0 0 1 7.4 2 4.2 4.2 0 0 1 10.76 3.68L12 5.333 13.24 3.68A4.2 4.2 0 0 1 16.6 2M7.562 5A1 1 0 0 0 7.562 7H10.586L9.146 5.56A1.9 1.9 0 0 0 7.795 5zM16.205 5A1.9 1.9 0 0 0 14.855 5.56L13.415 7H16.438A1 1 0 0 0 16.439 5z"/></svg></span><span>
    Gifts
</span>
</span>
  </a>
</li><li class="wt-mr-xs-3">
  <a
    href="https://www.etsy.com/r/curated/analog-holiday-activities?sections=1501340826646&ref=analogholiday121426_cat_nav"
    class="wt-btn wt-btn--transparent wt-btn--small "
    data-menu-ui="menuitem"
    data-ui="top-nav-category-link"
    
    >
    Analog Holiday Activities
  </a>
</li><li class="wt-mr-xs-3">
  <a
    href="/featured/hub/home-favorites?ref=contentful_promo_cat_nav-4"
    class="wt-btn wt-btn--transparent wt-btn--small "
    data-menu-ui="menuitem"
    data-ui="top-nav-category-link"
    
    data-node-id="2" >
    Home Favorites
  </a>
</li><li class="wt-mr-xs-3">
  <a
    href="/featured/hub/fashion-favorites?ref=contentful_promo_cat_nav-5"
    class="wt-btn wt-btn--transparent wt-btn--small "
    data-menu-ui="menuitem"
    data-ui="top-nav-category-link"
    
    data-node-id="3" >
    Fashion Finds
  </a>
</li><li class="wt-mr-xs-3">
  <a
    href="/r/curated/etsys-best-vintage-finds?sections=1461029776888&narrow=best-vintage-finds&ref=contentful_promo_cat_nav-6"
    class="wt-btn wt-btn--transparent wt-btn--small "
    data-menu-ui="menuitem"
    data-ui="top-nav-category-link"
    
    data-node-id="4" >
    Vintage
  </a>
</li><li class="wt-mr-xs-3">
  <a
    href="/r/curated/interests?sections=1526901018819&narrow=interests&include_perso_ranker=1&ref=contentful_promo_cat_nav-7"
    class="wt-btn wt-btn--transparent wt-btn--small "
    data-menu-ui="menuitem"
    data-ui="top-nav-category-link"
    
    >
    Interests
  </a>
</li><li class="wt-mr-xs-3">
  <a
    href="/featured/hub/weddings-hub?ref=contentful_promo_cat_nav-9"
    class="wt-btn wt-btn--transparent wt-btn--small "
    data-menu-ui="menuitem"
    data-ui="top-nav-category-link"
    
    >
    Wedding Guide
  </a>
</li>
                      
                </ul>
            </div>
        </div>
    </div>
</nav></div>




<div class="wt-overlay wt-z-index-4" aria-hidden="true" data-ui="overlay"></div>

<noscript>
    <div class="wt-body-max-width wt-pt-xs-2 wt-pl-xs-2 wt-pr-xs-2 wt-pl-md-4 wt-pr-md-4 wt-pt-md-3 wt-pb-xs-0">
        <div id="javascript-nag" class="wt-alert wt-alert--inline wt-alert--success-01 wt-mb-xs-2">
            <div> Take full advantage of our site features by enabling JavaScript. </div>
        </div>
    </div>
</noscript>
<div class="sidebar-cart-carat"></div>
        

        <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/buildavite/chunk-a-vendor.CEqVPYmj.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/buildavite/chunk-b-etsylibs.CSTaahqA.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/collage/web-components/index.B2h1N1i-.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/app-shell/globals/index.D8npLTc7.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common__common-entrypoints__runtime-helpers.fxyWS1Vm.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/rolldown-runtime.VZO7guw5.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common__common-entrypoints__node_modules.DdyfYIwb.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common__common-entrypoints__web-toolkit.BhNlt39s.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/join_neu/phone_confirmation_flow/steps/accessGateway.d2H7DheM.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common/neu/specsAsync.CaM2CZfU.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common/utility/modules/isTouchSupported.Bp4R3gRZ.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/util/contains.B5EZkcAR.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/modules/Api/src/TsClient/constraintGuards.B07ZrQFS.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/bootstrap/a11y/A11yHealthMetricsSetup.DSSRSDR9.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/util/snakeCaseKeys.aUlRR-O9.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/base-modules/header.B36fckKQ.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/modules/ConsentManagement/src/Transcend-Integration.Bwb-VZjy.js" as="script" fetchpriority="low">

<script nonce="2EpxRe8ra4H5x4kagoqWdF4H">__webpack_public_path__ = "https://www.etsy.com/ac/evergreenVendorB/js/en-US/";</script>

   <script src="https://www.etsy.com/paula/v3/polyfill.min.js?etsy-v=v5&flags=gated&features=AbortController%2CDOMTokenList.prototype.@@iterator%2CDOMTokenList.prototype.forEach%2CIntersectionObserver%2CIntersectionObserverEntry%2CNodeList.prototype.@@iterator%2CNodeList.prototype.forEach%2CObject.preventExtensions%2CString.prototype.anchor%2CString.raw%2Cdefault%2Ces2015%2Ces2016%2Ces2017%2Ces2018%2Ces2019%2Ces2020%2Ces2021%2Ces2022%2Cfetch%2CgetComputedStyle%2CmatchMedia%2Cperformance.now" nonce="2EpxRe8ra4H5x4kagoqWdF4H" crossorigin defer></script>
   <script src="https://www.etsy.com/ac/viteEightB/js/en-US/buildavite/chunk-a-vendor.CEqVPYmj.js" type="module" nonce="2EpxRe8ra4H5x4kagoqWdF4H" crossorigin defer></script>
   <script src="https://www.etsy.com/ac/viteEightB/js/en-US/buildavite/chunk-b-etsylibs.CSTaahqA.js" type="module" nonce="2EpxRe8ra4H5x4kagoqWdF4H" crossorigin defer></script>
   <script src="https://www.etsy.com/ac/viteEightB/js/en-US/collage/web-components/index.B2h1N1i-.js" type="module" nonce="2EpxRe8ra4H5x4kagoqWdF4H" crossorigin defer></script>
   <script src="https://www.etsy.com/ac/viteEightB/js/en-US/app-shell/globals/index.D8npLTc7.js" type="module" nonce="2EpxRe8ra4H5x4kagoqWdF4H" crossorigin defer></script>
   <script src="https://www.etsy.com/ac/viteEightB/js/en-US/modules/ConsentManagement/src/Transcend-Integration.Bwb-VZjy.js" type="module" nonce="2EpxRe8ra4H5x4kagoqWdF4H" crossorigin defer></script>

        <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">window.performance&&performance.mark&&performance.mark("_etsy_mark_measure_streaming_head_end")</script><script nonce="2EpxRe8ra4H5x4kagoqWdF4H">window.performance&&performance.mark&&performance.mark("_etsy_mark_measure_streaming_tail_start")</script>

        <link rel="stylesheet" href="https://www.etsy.com/dac/site-chrome/footer/footer.911ac6d1c3f7b1,gdpr/settings-overlay.7eecf8267323c7,collage/main.d0d9e79703ec16.css?variant=sasquatch" type="text/css" />
        <link rel="stylesheet" href="https://www.etsy.com/dac/common/stars-svg.7eecf8267323c7,neu/modules/favorite_listing_button.7eecf8267323c7,neu/modules/quickview.7eecf8267323c7,neu/modules/listing_card.7eecf8267323c7,listzilla/responsive/listing-page-desktop.c077c0e62ffb2d,listing-page/image-carousel/responsive.7eecf8267323c7,listzilla/image-overlay.7eecf8267323c7,web-toolkit-v2/modules/forms/radios.7eecf8267323c7,__modules__ListingPage__src__/PrimaryContentSection/styles.b7f037078d19e9,__modules__ListingPage__src__/Price/styles.8c3213f94b115b,__modules__ListingPage__src__/BuyBoxSection/View.7eecf8267323c7,common/simple-overlay.24d230053bfcde,neu/payment_icons.7eecf8267323c7,neu/apple_pay.24d230053bfcde,neu/google_pay.7eecf8267323c7,listings3/checkout/single-listing.7eecf8267323c7,common/forms.7eecf8267323c7,__modules__ListingPage__src__/ListingTitle/truncation.0363e194e4a0d7,reviews/histogram.7eecf8267323c7,__modules__ListingPage__src__/ProductDetails/Highlights/bulleted.7eecf8267323c7,__modules__ListingPage__src__/Description/rich-description.7eecf8267323c7,__modules__ListingPage__src__/ProductDetails/Description/read-more.de50919e28bf51,__modules__ListingPage__src__/ShippingDestinationForm/dialog.21a9cbaa242d82,__modules__ListingPage__src__/ShippingHighlights/LabelWithPopover/dialog.da679fd0ba9d05,__modules__ListingPage__src__/GiftTeaserIngress/View.7eecf8267323c7,web-toolkit-v2/modules/panels/panels.7eecf8267323c7,__modules__ListingPage__src__/LegalAndRegulatory/styles.7eecf8267323c7,__modules__ListingPage__src__/SecondaryContentSection/InfoColumn.348685283d0b42,listzilla/responsive/review-content-modal.7eecf8267323c7,appreciation_photos/photo_overlay.7eecf8267323c7,listzilla/reviews/reviews_skeleton.24d230053bfcde,listzilla/reviews/reviews-section.7eecf8267323c7,__modules__Reviews__src__/Components/Header/styles-redesign.7eecf8267323c7,reviews/rating-calculation-tooltip.7eecf8267323c7,listzilla/responsive/max-height-review.24d230053bfcde,reviews/categorical-tags.7eecf8267323c7,web-toolkit-v2/modules/chips/selectable_chip.7eecf8267323c7,web-toolkit-v2/modules/chips/chip_group.7eecf8267323c7,sort-by-reviews.7eecf8267323c7,web-toolkit-v2/modules/dialogs/sheets.7eecf8267323c7,web-toolkit-v2/modules/dialogs/dialogs.7eecf8267323c7,__modules__Reviews__src__/DeepDive/ListingPage/styles.7eecf8267323c7,__modules__Reviews__src__/Media/Dialog/styles.7eecf8267323c7,__modules__Reviews__src__/Media/Carousel/styles.7eecf8267323c7,listzilla/appreciation-photos-section.24d230053bfcde,__modules__ListingPage__src__/SellerCred/Header/styles.7eecf8267323c7,neu/common/follow-shop-button.24d230053bfcde,shop2/common/rating-and-reviews-count.7eecf8267323c7,web-toolkit-v2/modules/banners/banners.7eecf8267323c7,__modules__ListingPage__src__/SellerCred/Badges/styles.7eecf8267323c7,__modules__ListingPage__src__/SellerCred/ShopReviews/View.7eecf8267323c7,__modules__ListingPage__src__/Recommendations/RecsRibbon/view.7eecf8267323c7,listzilla/responsive/tags.7eecf8267323c7,favorites/collection/gift-list-card.7eecf8267323c7,web-toolkit-v2/modules/forms/checkboxes.7eecf8267323c7,web-toolkit-v2/modules/action_groups/action_groups.7eecf8267323c7,favorites/collection/list.7eecf8267323c7,favorites/collection/row.7eecf8267323c7,favorites/adaptive-height-desktop.7eecf8267323c7,__modules__ConditionalSaleInterstitial__src__/styles.02149cde20b454,__modules__CollectionRecsV2__src__/Views/Grid/view.7eecf8267323c7,category-nav/v2/breadcrumb_nav.24d230053bfcde.css?variant=sasquatch" type="text/css" />

        <script type="application/ld+json">{"@type":"Product","@context":"https:\/\/schema.org","url":"https:\/\/www.etsy.com\/listing\/4570646531\/woodworker-gift-t-shirt-carpenter-diy","name":"Woodworker Gift T-Shirt, Carpenter DIY Sweatshirt, Comfort Colors\u00ae Apparel","sku":"4570646531","description":"Get ready to make some sawdust with this hilarious goose woodworking T-shirt or cozy sweatshirt, perfect for any DIY enthusiast. Featuring a charming goose in a beanie with a saw and plank, this unique apparel celebrates the spirit of crafting and hands-on projects. It&#39;s an ideal and thoughtful present for carpenters, crafters, hobbyists, or anyone who loves a good laugh, making it perfect for Father&#39;s Day, birthdays, or just because.\n\nProduct Features for Comfort Colors 1717:\n\nFabrication: Medium fabric (6.1 oz\/yd\u00b2 (206.8 g\/m\u00b2)). Garment-dyed fabric. 100% ring-spun cotton\nFit: Relaxed fit\nSizing: Unisex Sizing\nLabel: Sewn-in twill label\n\n\nProduct Features for Gildan 18000:\n\nFabrication: Medium-heavy fabric (8.0 oz\/yd\u00b2 (271.25 g\/m\u00b2)), 50% cotton, 50% polyester\nSeams: Without side seams\nFit: Loose fit\nSizing: Unisex Sizing\nLabel: Sewn-in label","image":[{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/76fa2e\/8536885423\/il_fullxfull.8536885423_r5bq.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/76fa2e\/8536885423\/il_340x270.8536885423_r5bq.jpg","description":"Brown Comfort Colors t-shirt with duck wearing hat, holding saw and wood, saying &quot;Off to make more sawdust.&quot;"},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/0b4360\/8536885347\/il_fullxfull.8536885347_rzg2.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/0b4360\/8536885347\/il_340x270.8536885347_rzg2.jpg","description":"Ivory t-shirt with a duck graphic holding a saw and wood, saying &quot;Off to make more sawdust.&quot;"},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/6db548\/8536885225\/il_fullxfull.8536885225_82bh.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/6db548\/8536885225\/il_340x270.8536885225_82bh.jpg","description":"T-shirt with goose wearing hat holding lumber and saw, text reads &quot;Off to make more sawdust&quot;."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/acc440\/8536885187\/il_fullxfull.8536885187_7hk2.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/acc440\/8536885187\/il_340x270.8536885187_7hk2.jpg","description":"Crewneck sweatshirt with a goose holding a saw and wood, text &quot;Off to make more sawdust&quot;."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/acd266\/8488984592\/il_fullxfull.8488984592_pppx.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/acd266\/8488984592\/il_340x270.8488984592_pppx.jpg","description":"Black t-shirt with a duck graphic and &quot;Off to make more sawdust&quot; text."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/5e0316\/8536885053\/il_fullxfull.8536885053_ondt.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/5e0316\/8536885053\/il_340x270.8536885053_ondt.jpg","description":"Light blue t-shirt with illustration of a duck wearing a hat holding wood and a saw."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/a82701\/8536884923\/il_fullxfull.8536884923_76d6.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/a82701\/8536884923\/il_340x270.8536884923_76d6.jpg","description":"Black sweatshirt with cartoon goose holding wood and saw, text says &quot;Off to make more sawdust.&quot;"},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/a46b2f\/8488984464\/il_fullxfull.8488984464_j6p3.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/a46b2f\/8488984464\/il_340x270.8488984464_j6p3.jpg","description":"Pink t-shirt with text &quot;Off to make more sawdust&quot; and a duck graphic holding wood and a saw."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/6a5606\/8488984326\/il_fullxfull.8488984326_dzc2.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/6a5606\/8488984326\/il_340x270.8488984326_dzc2.jpg","description":"T-shirt with duck graphic and &quot;Off to make more sawdust&quot; text."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/8f4eb2\/8488984252\/il_fullxfull.8488984252_7hzz.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/8f4eb2\/8488984252\/il_340x270.8488984252_7hzz.jpg","description":"T-shirt with a duck wearing a hat, holding wood and a saw, with text &quot;Off to make more sawdust&quot;."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/7758b9\/8536884695\/il_fullxfull.8536884695_rrab.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/7758b9\/8536884695\/il_340x270.8536884695_rrab.jpg","description":"Comfort Colors 1717 chart showing t-shirts with a duck graphic and &quot;Off to make more sawdust&quot; text."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/ee6a37\/8536884647\/il_fullxfull.8536884647_24q7.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/ee6a37\/8536884647\/il_340x270.8536884647_24q7.jpg","description":"Comfort Colors 1717 size chart with garment measurements in inches."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/3c11bb\/8536884583\/il_fullxfull.8536884583_sh79.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/3c11bb\/8536884583\/il_340x270.8536884583_sh79.jpg","description":"Gildan 1800 Color Chart: Sweatshirts with a duck holding a chainsaw and text."},{"@type":"ImageObject","@context":"https:\/\/schema.org","author":"FoggySnailStudio","contentURL":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/3f5fdf\/8488984008\/il_fullxfull.8488984008_f2hm.jpg","thumbnail":"https:\/\/i.etsystatic.com\/66800860\/r\/il\/3f5fdf\/8488984008\/il_340x270.8488984008_f2hm.jpg","description":"Gildan 18000 unisex sweatshirt size guide table with measurements."}],"category":"Clothing < Gender-Neutral Adult Clothing < Tops & Tees < T-shirts","brand":{"@type":"Brand","@context":"https:\/\/schema.org","name":"FoggySnailStudio"},"logo":"https:\/\/i.etsystatic.com\/66800860\/r\/isla\/b106bd\/86264214\/isla_500x500.86264214_cwsf1bf8.jpg","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":8},"offers":{"@type":"Offer","eligibleQuantity":119629,"price":"18.00","priceSpecification":[{"@type":"UnitPriceSpecification","priceCurrency":"USD","minPrice":"18.00","maxPrice":"33.75"},{"@type":"UnitPriceSpecification","priceType":"https:\/\/schema.org\/StrikethroughPrice","price":"24.00","minPrice":"24.00","maxPrice":"45.00","priceCurrency":"USD"}],"priceCurrency":"USD","availability":"https:\/\/schema.org\/InStock","shippingDetails":{"@type":"OfferShippingDetails","shippingOrigin":{"@type":"DefinedRegion","addressCountry":"US"},"shippingDestination":{"@type":"DefinedRegion","addressCountry":"PE"}}},"review":[{"@type":"Review","reviewRating":{"@type":"Rating","ratingValue":5,"bestRating":5},"datePublished":"2026-12-20","reviewBody":"great t-shirt for woodworking person","author":{"@type":"Person","name":"Anne"}},{"@type":"Review","reviewRating":{"@type":"Rating","ratingValue":4,"bestRating":5},"datePublished":"2026-12-19","reviewBody":"Arrived as ordered. Looking forward to seeing how my husband likes it.","author":{"@type":"Person","name":"aegglest6"}},{"@type":"Review","reviewRating":{"@type":"Rating","ratingValue":5,"bestRating":5},"datePublished":"2026-12-14","reviewBody":"This item was sent to my granddaughter for Christmas. I know she will love it. We appreciate the fast delivery and arrival by Christmas \ud83c\udf84 \ud83d\ude4c","author":{"@type":"Person","name":"Kim McDonald"}},{"@type":"Review","reviewRating":{"@type":"Rating","ratingValue":5,"bestRating":5},"datePublished":"2026-12-14","reviewBody":"Very cute! Perfect quirky woodworkers shirt","author":{"@type":"Person","name":"Caitlyn Watson"}}]}</script>
<script type="application/ld+json">{"@type":"VideoObject","@context":"https:\/\/schema.org","name":"Woodworker Gift T-Shirt, Carpenter DIY Sweatshirt, Comfort Colors\u00ae Apparel","description":"Get ready to make some sawdust with this hilarious goose woodworking T-shirt or cozy sweatshirt, perfect for any DIY enthusiast. Featuring a charming goose in a beanie with a saw and plank, this unique apparel celebrates the spirit of crafting and hands-on projects. It&#39;s an ideal and thoughtful present for carpenters, crafters, hobbyists, or anyone who loves a good laugh, making it perfect for Father&#39;s Day, birthdays, or just because.\n\nProduct Features for Comfort Colors 1717:\n\nFabrication: Medium fabric (6.1 oz\/yd\u00b2 (206.8 g\/m\u00b2)). Garment-dyed fabric. 100% ring-spun cotton\nFit: Relaxed fit\nSizing: Unisex Sizing\nLabel: Sewn-in twill label\n\n\nProduct Features for Gildan 18000:\n\nFabrication: Medium-heavy fabric (8.0 oz\/yd\u00b2 (271.25 g\/m\u00b2)), 50% cotton, 50% polyester\nSeams: Without side seams\nFit: Loose fit\nSizing: Unisex Sizing\nLabel: Sewn-in label","thumbnailUrl":["https:\/\/v.etsystatic.com\/e\/videos\/7b14\/4707690a-2537-4e94-9b97-1fdae63ba467\/listing_thumbnail_v1.jpg","https:\/\/v.etsystatic.com\/e\/videos\/7b14\/4707690a-2537-4e94-9b97-1fdae63ba467\/listing_poster_v1.jpg"],"uploadDate":"2026-09-07T10:08:19-04:00","duration":"PT19S","contentURL":"https:\/\/v.etsystatic.com\/e\/videos\/7b14\/4707690a-2537-4e94-9b97-1fdae63ba467\/vid_v1.mp4"}</script>
<script type="application/ld+json">{"@context":"https:\/\/schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Clothing","item":"https:\/\/www.etsy.com\/c\/clothing?explicit=1&ref=breadcrumb_listing"},{"@type":"ListItem","position":2,"name":"Gender-Neutral Adult Clothing","item":"https:\/\/www.etsy.com\/c\/clothing\/gender-neutral-adult-clothing?explicit=1&ref=breadcrumb_listing"},{"@type":"ListItem","position":3,"name":"Tops & Tees","item":"https:\/\/www.etsy.com\/c\/clothing\/gender-neutral-adult-clothing\/tops-and-tees?explicit=1&ref=breadcrumb_listing"},{"@type":"ListItem","position":4,"name":"T-shirts","item":"https:\/\/www.etsy.com\/c\/clothing\/gender-neutral-adult-clothing\/tops-and-tees\/tshirts?explicit=1&ref=breadcrumb_listing"}]}</script>

        

        <div data-below-header>
            
        </div>

        

        <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">
    var webVitals=function(t){"use strict";class e{t;o=0;i=[];l(t){if(t.hadRecentInput)return;const e=this.i[0],n=this.i.at(-1);this.o&&e&&n&&t.startTime-n.startTime<1e3&&t.startTime-e.startTime<5e3?(this.o+=t.value,this.i.push(t)):(this.o=t.value,this.i=[t]),this.t?.(t)}}const n=()=>{const t=performance.getEntriesByType("navigation")[0];if(t&&t.responseStart>0&&t.responseStart<performance.now())return t},o=t=>{if("loading"===document.readyState)return"loading";const e=n();if(e){if(t<e.domInteractive)return"loading";if(0===e.domContentLoadedEventStart||t<e.domContentLoadedEventStart)return"dom-interactive";if(0===e.domComplete||t<e.domComplete)return"dom-content-loaded"}return"complete"},i=t=>{const e=t.nodeName;return 1===t.nodeType?e.toLowerCase():e.toUpperCase().replace(/^#/,"")},r=t=>{let e="";try{for(;9!==t?.nodeType;){const n=t,o=n.id?"#"+n.id:[i(n),...Array.from(n.classList??[]).sort()].join(".");if(e.length+o.length>99)return e||o;if(e=e?o+">"+e:o,n.id)break;t=n.parentNode}}catch{}return e},a=new WeakMap;function s(t,e){let n=a.get(e);return n||(n=new WeakMap,a.set(e,n)),n.get(t)||n.set(t,new e),n.get(t)}let c=-1;const f=()=>c,l=t=>{addEventListener("pageshow",(e=>{e.persisted&&(c=e.timeStamp,t(e))}),!0)},u=(t,e,n,o)=>{let i,r;return a=>{e.value>=0&&(a||o)&&(r=e.value-(i??0),(r||void 0===i)&&(i=e.value,e.delta=r,e.rating=((t,e)=>t>e[1]?"poor":t>e[0]?"needs-improvement":"good")(e.value,n),t(e)))}},d=t=>{requestAnimationFrame((()=>requestAnimationFrame((()=>t()))))},h=()=>n()?.activationStart??0;let g=-1;const v=new Set,p=()=>"hidden"!==document.visibilityState||document.prerendering?1/0:0,m=t=>{if("hidden"===document.visibilityState){if("visibilitychange"===t.type)for(const t of v)t();isFinite(g)||(g="visibilitychange"===t.type?t.timeStamp:0,removeEventListener("prerenderingchange",m,!0))}},y=(t=!1)=>{if(t&&(g=1/0),g<0){const t=h(),e=document.prerendering?void 0:globalThis.performance.getEntriesByType("visibility-state").find((e=>"hidden"===e.name&&e.startTime>=t))?.startTime;g=e??p(),addEventListener("visibilitychange",m,!0),addEventListener("prerenderingchange",m,!0),l((()=>{setTimeout((()=>{g=p()}))}))}return{get firstHiddenTime(){return g},onHidden(t){v.add(t)}}},b=(t,e=-1,o,i=0,r,a,s)=>{const c=n(),l=c?.navigationId||0;let u="navigate";o?u=o:f()>=0?u="back-forward-cache":c&&(document.prerendering||h()>0?u="prerender":document.wasDiscarded?u="restore":c.type&&(u=c.type.replace(/_/g,"-")));return{name:t,value:e,rating:"good",delta:0,entries:[],id:`v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,navigationType:u,navigationId:i||l,navigationInteractionId:r,navigationURL:a||c?.name,navigationStartTime:s||0}},M=(t,e,n={})=>{try{const o=t.filter((t=>PerformanceObserver.supportedEntryTypes.includes(t)));if(o.length>0){const t=new PerformanceObserver((t=>{queueMicrotask((()=>{const n=t.getEntries();o.length>1&&n.sort(((t,e)=>t.startTime+t.duration-(e.startTime+e.duration))),e(n)}))}));for(const e of o)t.observe({type:e,buffered:!0,...n});return t}}catch{}},E=t=>globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation")&&"function"==typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint&&t&&t.reportSoftNavs,T=(t,e)=>{if(t.set(e.navigationId,e),t.size>2){const e=t.keys().next().value;void 0!==e&&t.delete(e)}},w=t=>{let e=!1;return()=>{e||(t(),e=!0)}};class _{u}const k=t=>{document.prerendering?addEventListener("prerenderingchange",t,!0):t()},L=[1800,3e3],S=[.1,.25],D=(t,n={})=>{const o=y();((t,e={})=>{const n=E(e);k((()=>{const o=s(e,_),i=y();let r,a=b("FCP");const c=M(["paint"],(t=>{for(const e of t)"first-contentful-paint"===e.name&&(c.disconnect(),e.startTime<i.firstHiddenTime&&(a.value=Math.max(e.startTime-h(),0),a.entries.push(e),a.navigationId=e.navigationId||a.navigationId,r(!0)))}));c&&(r=u(t,a,L,e.reportAllChanges),l((n=>{a=b("FCP",-1,"back-forward-cache",a.navigationId,a.navigationInteractionId,a.navigationURL,f()),r=u(t,a,L,e.reportAllChanges),d((()=>{a.value=performance.now()-n.timeStamp,r(!0)}))}))),n&&M(["soft-navigation"],(n=>{n.forEach((n=>{o.u&&n.navigationId&&T(o.u,n);const i=Math.max((n.presentationTime||n.paintTime||0)-n.startTime,0);a=b("FCP",i,"soft-navigation",n.navigationId,n.interactionId,n.name,n.startTime),r=u(t,a,L,e.reportAllChanges),r(!0)}))}),e)}))})(w((()=>{let i,r=b("CLS",0);const a=s(n,e),c=(e,o,s,c,f)=>{r=b("CLS",0,e,o,s,c,f),a.o=0,i=u(t,r,S,n.reportAllChanges)},h=(t=!1)=>{a.o>r.value&&(r.value=a.o,r.entries=a.i),i(t)},g=t=>{h(!0),c("soft-navigation",t.navigationId,t.interactionId,t.name,t.startTime)},v=t=>{for(const e of t)"soft-navigation"!==e.entryType?a.l(e):g(e);h()},p=["layout-shift"];E(n)&&p.push("soft-navigation");const m=M(p,v);m&&(i=u(t,r,S,n.reportAllChanges),o.onHidden((()=>{v(m.takeRecords()),i(!0)})),l((()=>{c("back-forward-cache",r.navigationId,r.navigationInteractionId,r.navigationURL,f()),d(i)})),setTimeout(i))})))},P=t=>t.find((t=>1===t.node?.nodeType))||t[0];let I=0,C=1/0,F=0;const O=t=>{for(const e of t)e.interactionId&&(C=Math.min(C,e.interactionId),F=Math.max(F,e.interactionId),I=F?(F-C)/7+1:0)};let j;const A=()=>j?I:performance.interactionCount??0,N=()=>{"interactionCount"in performance||j||(j=M(["event"],O,{durationThreshold:0}))};class W{h=0;g=[];v=new Map;p;m;M(){return A()-this.h}T(){this.h=A(),this.g.length=0,this.v.clear()}_(t){const e=this.M(),n=Math.min(this.g.length-1,Math.floor(e/50));return!e||-1!==n||"soft-navigation"!==t&&"back-forward-cache"!==t?this.g[n]:{k:8,id:-1,entries:[]}}l(t){if(this.p?.(t),!t.interactionId)return;const e=this.g.at(-1);let n=this.v.get(t.interactionId);if(n||this.g.length<10||t.duration>e.k){if(n?t.duration>n.k?(n.entries=[t],n.k=t.duration):t.duration===n.k&&t.startTime===n.entries[0].startTime&&n.entries.push(t):(n={id:t.interactionId,entries:[t],k:t.duration},this.v.set(n.id,n),this.g.push(n)),this.g.sort(((t,e)=>e.k-t.k)),this.g.length>10){const t=this.g.splice(10);for(const e of t)this.v.delete(e.id)}this.m?.(n)}}}const q=t=>{const e="requestIdleCallback"in globalThis?1e3:0,n=globalThis.requestIdleCallback||setTimeout,o=globalThis.cancelIdleCallback||clearTimeout;if("hidden"===document.visibilityState)t();else{const i=w(t);let r=-1;const a=()=>{o(r),i()};addEventListener("visibilitychange",a,{once:!0,capture:!0}),r=n((()=>{removeEventListener("visibilitychange",a,{capture:!0}),i()}),{timeout:e})}},B=[200,500];class R{p;u;l(t){this.p?.(t)}}const U=[2500,4e3];let V=50;const $=[],X=(t,e)=>{for(let n=t.length-1;n>=0;n--)if(e(t[n]))return t[n]};M(["resource"],(t=>{for(const e of t)$.push(e),$.length>V&&$.shift()}));return t.onCLS=(t,n={})=>{const i=s(n=Object.assign({},n),e),a=new WeakMap;i.t=t=>{if(t?.sources?.length){const e=P(t.sources),o=e?.node;if(o){const t=n.generateTarget?.(o)??r(o);a.set(e,t)}}};D((e=>{t((t=>{let e={};if(t.entries.length){const n=t.entries.reduce(((t,e)=>t.value>e.value?t:e));if(n?.sources?.length){const t=P(n.sources);t&&(e={largestShiftTarget:a.get(t),largestShiftTime:n.startTime,largestShiftValue:n.value,largestShiftSource:t,largestShiftEntry:n,loadState:o(n.startTime)})}}return Object.assign(t,{attribution:e})})(e))}),n)},t.onINP=(t,e={})=>{const n=s(e=Object.assign({},e),W);let i=[],a=[],c=0;const d=new WeakMap,h=new WeakMap;let g=!1;const v=()=>{g||(g=!0,q(p))},p=()=>{const t=new Set(n.g.map((t=>d.get(t.entries[0])))),e=a.length-10;a=a.filter(((n,o)=>o>=e||t.has(n)));const o=new Set;for(const t of a){const e=m(t.startTime,t.processingEnd);for(const t of e)o.add(t)}const r=i.length-10;i=i.filter(((t,e)=>o.has(t)||e>=r&&t.startTime>c)),g=!1};n.p=t=>{const n=t.startTime+t.duration;let o;c=Math.max(c,t.processingEnd);for(let i=a.length-1;i>=0;i--){const r=a[i];if(Math.abs(n-r.renderTime)<=8){o=r,o.startTime=Math.min(t.startTime,o.startTime),o.processingStart=Math.min(t.processingStart,o.processingStart),o.processingEnd=Math.max(t.processingEnd,o.processingEnd),e.includeProcessedEventEntries&&o.entries.push(t);break}}o||(o={startTime:t.startTime,processingStart:t.processingStart,processingEnd:t.processingEnd,renderTime:n,entries:e.includeProcessedEventEntries?[t]:[]},a.push(o)),t.interactionId&&d.set(t,o),v()},n.m=t=>{if(!h.get(t)){const n=t.entries.find((t=>t.target))?.target;if(n){const o=e.generateTarget?.(n)??r(n);h.set(t,o)}else{const e=t.entries.find((t=>t.targetSelector))?.targetSelector;e&&h.set(t,e)}}};const m=(t,e)=>{const n=[];for(const o of i)if(!(o.startTime+o.duration<t)){if(o.startTime>e)break;n.push(o)}return n},T=t=>{if(0===t.entries.length){const e=t.navigationStartTime||0,n={processedEventEntries:[],longAnimationFrameEntries:[],inputDelay:0,processingDuration:0,presentationDelay:t.value,loadState:o(e)};return Object.assign(t,{attribution:n})}const e=t.entries[0],i=d.get(e),r=Math.max(i.processingStart,e.startTime),a=Math.max(e.startTime+e.duration,r),s=Math.min(i.processingEnd,a),c=i.entries.sort(((t,e)=>t.processingStart-e.processingStart)),f=m(e.startTime,s),l=n.v.get(e.interactionId),u={interactionTarget:h.get(l),interactionType:e.name.startsWith("key")?"keyboard":"pointer",interactionTime:e.startTime,nextPaintTime:a,processedEventEntries:c,longAnimationFrameEntries:f,inputDelay:r-e.startTime,processingDuration:s-r,presentationDelay:a-s,loadState:o(e.startTime),longestScript:void 0,totalScriptDuration:void 0,totalStyleAndLayoutDuration:void 0,totalPaintDuration:void 0,totalUnattributedDuration:void 0};return(t=>{const e=t.interactionTime,n=t.nextPaintTime;if(!t.longAnimationFrameEntries?.length||!e||!n)return;const o=t.inputDelay,i=t.processingDuration;let r,a,s=0,c=0,f=0,l=0;for(const n of t.longAnimationFrameEntries){c=c+n.startTime+n.duration-n.styleAndLayoutStart;for(const t of n.scripts){const n=t.startTime+t.duration;if(n<e)continue;const f=n-Math.max(e,t.startTime),u=t.duration?f/t.duration*t.forcedStyleAndLayoutDuration:0;s+=f-u,c+=u,f>l&&(a=t.startTime<e+o?"input-delay":t.startTime>=e+o+i?"presentation-delay":"processing-duration",r=t,l=f)}}const u=t.longAnimationFrameEntries.at(-1),d=u?u.startTime+u.duration:0;d>=e+o+i&&(f=n-d),r&&a&&(t.longestScript={entry:r,subpart:a,intersectingDuration:l}),t.totalScriptDuration=s,t.totalStyleAndLayoutDuration=c,t.totalPaintDuration=f,t.totalUnattributedDuration=n-e-s-c-f})(u),Object.assign(t,{attribution:u})};M(["long-animation-frame"],(t=>{i=i.concat(t),v()}),e),((t,e={})=>{if(!globalThis.PerformanceEventTiming||!("interactionId"in PerformanceEventTiming.prototype))return;const n=y();k((()=>{N();let o,i=b("INP");const r=s(e,W),a=(n,a,s,c,f)=>{r.T(),i=b("INP",-1,n,a,s,c,f),o=u(t,i,B,e.reportAllChanges)},c=()=>{const t=r._(i.navigationType);t&&t.k!==i.value&&(i.value=t.k,i.entries=t.entries,o())},d=t=>{c(),o(!0),a("soft-navigation",t.navigationId,t.interactionId,t.name,t.startTime)},h=(t,e=!1)=>{q((()=>{for(const e of t)"soft-navigation"!==e.entryType?r.l(e):d(e);c(),e&&o(!0)}))},g=["event","first-input"];E(e)&&g.push("soft-navigation");const v=M(g,h,{...e,durationThreshold:e.durationThreshold??40});o=u(t,i,B,e.reportAllChanges),v&&(n.onHidden((()=>{h(v.takeRecords(),!0)})),l((()=>{a("back-forward-cache",i.navigationId,i.navigationInteractionId,i.navigationURL,f())})))}))})((e=>{t(T(e))}),e)},t.onLCP=(t,e={})=>{null!=(e=Object.assign({},e)).resourceBufferSize&&(V=e.resourceBufferSize);const o=s(e,R),i=new WeakMap;E(e)&&(o.u=new Map),o.p=t=>{const n=t.element;if(n){const o=e.generateTarget?.(n)??r(n);i.set(t,o)}else t.id&&i.set(t,`#${t.id}`)};((t,e={})=>{let n=!1;const o=E(e);k((()=>{let i,r=y(),a=b("LCP");const c=s(e,R),g=(o,s,c,f,l)=>{a=b("LCP",-1,o,s,c,f,l),i=u(t,a,U,e.reportAllChanges),n=!1,"soft-navigation"===o&&(r=y(!0))},v=t=>{c.u&&t.navigationId&&T(c.u,t),n||i(!0),g("soft-navigation",t.navigationId,t.interactionId,t.name,t.startTime);const e=t.getLargestInteractionContentfulPaint?.();e&&p([e])},p=t=>{e.reportAllChanges||o||(t=t.slice(-1));for(const e of t){if(!e)continue;if("soft-navigation"===e.entryType){v(e);continue}let t=0,n=[],o=e.startTime;if("largest-contentful-paint"===e.entryType)t=Math.max(e.startTime-h(),0),c.l(e),n=[e];else if("interaction-contentful-paint"===e.entryType){const i=e;if(!a.navigationId)continue;if("interactionId"in i&&i.interactionId!=a.navigationInteractionId)continue;o=i.largestContentfulPaint?.renderTime||0,t=Math.max(o-e.startTime,0),i.largestContentfulPaint&&(c.l(i.largestContentfulPaint),n=[i.largestContentfulPaint])}o<r.firstHiddenTime&&(a.value=t,a.entries=n,i())}},m=["largest-contentful-paint"];o&&m.push("interaction-contentful-paint","soft-navigation");const E=M(m,p);if(E){i=u(t,a,U,e.reportAllChanges);const r=["keydown","click","visibilitychange"],s=t=>{if(t.isTrusted&&!n){const t=a.id;q((()=>{if(!n){if(!o){E.disconnect();for(const t of r)removeEventListener(t,s,{capture:!0})}t===a.id&&(n=!0,i(!0))}}))}};for(const t of r)addEventListener(t,s,{capture:!0});l((o=>{g("back-forward-cache",a.navigationId,a.navigationInteractionId,a.navigationURL,f()),i=u(t,a,U,e.reportAllChanges),d((()=>{a.value=performance.now()-o.timeStamp,n=!0,i(!0)}))}))}}))})((e=>{t((t=>{let e={timeToFirstByte:0,resourceLoadDelay:0,resourceLoadDuration:0,elementRenderDelay:t.value};if(t.entries.length){const r=t.entries.at(-1),a=t=>t.name===r.url&&(t.requestStart||t.startTime)<=r.startTime,s=r.url&&(X($,a)||X(performance.getEntriesByType("resource"),a));let c;e.target=i.get(r),e.lcpEntry=r,r.url&&(e.url=r.url),s&&(e.lcpResourceEntry=s);let f=0,l=0;if("soft-navigation"!==t.navigationType?(c=n(),f=c?.activationStart??0,l=c?.responseStart??0):(f=t.navigationStartTime||0,c=o.u?.get(t.navigationId)),c){const n=Math.max(0,l-f),o=Math.max(n,s?(s.requestStart||s.startTime)-f:0),i=Math.min(t.value,Math.max(o,s?s.responseEnd-f:0));e={...e,timeToFirstByte:n,resourceLoadDelay:o-n,resourceLoadDuration:i-o,elementRenderDelay:t.value-i,navigationEntry:c}}}return Object.assign(t,{attribution:e})})(e))}),e)},Object.defineProperty(t,"L",{value:!0}),t}({});
</script>

        <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">
        window.Etsy=window.Etsy||{};
        Etsy.Context=Etsy.Context||{};
        (function() {
            function assign(firstSource, secondSource) {
                if (!secondSource) return;
                var out = Object(firstSource);
                for (var key in secondSource) {
                    if (Object.prototype.hasOwnProperty.call(secondSource, key)) {
                        out[key] = secondSource[key];
                    }
                }
                return out;
            }
            Etsy.Context.feature=assign(Etsy.Context.feature ? Etsy.Context.feature : {}, {"profile_dropdown_to_help_center":false,"isAppShellEnabled":true,"passesCookieBannerPreflight":false,"is_buildavite_enabled":true,"is_footer_ships_from_listing_page_parity_enabled":true,"seller_platform_web.buyer_inquiry":false,"seller_platform_web.seller_local_time":false,"seller_platform_web.item_detail_overlay":false,"buyer_promise.issue_resolution.fee_avoidance_v2":false,"content_moderation.convo_safety.structured_convos":false,"risk_experience.buyer_email_verification":false});
            Etsy.Context.data=assign(Etsy.Context.data ? Etsy.Context.data : {}, {"is_mobile":false,"should_auto_redirect":false,"locale_settings":{"language":{"code":"en-US","id":0,"name":"English (US)","translation":"English (US)","is_detected":false,"is_default":true},"currency":{"currency_id":840,"code":"USD","name":"United States Dollar","number_precision":2,"symbol":"$","listing_enabled":true,"browsing_enabled":true,"buyer_location_restricted":false,"is_synthetic":true,"is_detected":false,"is_default":true,"append_currency_symbol":false},"region":{"code":"PE","country_id":171,"name":"Peru","translation":"Peru","is_detected":false,"is_default":false,"is_EU_region":false},"subdir_code":""},"neu_api_specs_sample_rate":null,"FB_GRAPHQL_VERSION":"v2.10","page_guid":"105aa489539a.0fc6635f75fb81bc545b.00","primary_event_name":"view_listing","request_uuid":"EuKSFFeu31_TWiZ2n9KGPz9l5Gc6","user_is_test_account":false,"user_id":null,"css_variant":"sasquatch","css_dynamic":true,"runtime_analysis":false,"collage_shadow_dom_css_url":"https:\/\/www.etsy.com\/ac\/sasquatch\/css\/collage\/shadow.7509167b8800cf.css","vite_public_path":"https:\/\/www.etsy.com\/ac\/viteEightB\/js\/en-US\/","collage_translations":{"ad":"Ad","ad_by_etsy_seller":"Ad by Etsy Seller","dismiss":"Dismiss","loading":"Loading","add_to_favorites":"Add to favorites","remove_from_favorites":"Added to favorites. Remove?","required":"Required","optional_parenthetical":"(optional)","star_seller":"Star Seller","new_tab":"Opens a new tab","static_star_rating":"Rating: {rating} out of 5 stars","static_star_rating_with_count":"Rating: {rating} out of 5 stars, {reviewCount} reviews","selectable_group_placeholder":"Choose an option","message_sending":"Sending","message_sent":"Sent","message_delivered":"Delivered","message_not_sent":"Wasn't sent\u2014view options","message_retry":"Retry","message_delete":"Delete","pagination_previous":"Previous page","pagination_next":"Next page","pagination_current_page":"Current page"},"css_host":"https:\/\/www.etsy.com","guest_uaid":["-knX3sTz25tcKwfzRTza9fpS2vu1","-knX3sTz25tcKwfzRTza9fpS2vu1"],"is_app_shell":true,"csrf_nonce":"3:1798149356:-Deg4BrM9xxHLiIcO3ApNIjJOD-E:caf41a0c60d4c7e9edabc99c17a3138b6e250aabdfe8a529ace0e174afb58068","uaid_nonce":"3:1798149356:S6kSoGNeiVPE6YV3xxeF1cQkCipU:9bcdc4cd9a6f4bd15c613e38ddb62abd6db187ffedac655436045f43c6df460f","clientlogger":{"is_enabled":true,"endpoint":"\/clientlog","logs_per_page":6,"id":"EuKSFFeu31_TWiZ2n9KGPz9l5Gc6","digest":"fb7873cb8021fca0ab3eee9d7671068f4152edd5","enabled_features":["info","warn","error","basic","uncaught"]},"01125905a4e5ddf2_appshell_fallback":"recs-impression","3c65557fa67e42dc_appshell_fallback":"b42cc6a587269d9ee","c5420ec98ed7db34_appshell_fallback":"baf8f04245f6b57e6","c6868f34b68e184c_appshell_fallback":"buyer-impression","imp_listener_sources":["ads","search","recs","buyer","nonlisting"],"impact_tracker_should_prompt_signin":false,"impact_tracker_should_direct_open":false,"shop_favorites_see_all_link":"See all","shop_favorites_search_header":"Shops you follow","is_mobile_shop_search":false,"show_simplified_mobile_header":false,"remove_catnav_for_bots":false,"should_show_w2a_gated_favoriting":false,"sign_in_modal_mweb":false,"is_streamlined_sign_in_enabled":false,"is_eligible_for_local_shops_in_zero_pane":false,"zero_pane_local_shop_image_url":"","user_location_geoname_id":null,"user_location_label":"","city_suggestions":[],"local_shops_surprise_me_geoname_id":null,"is_eligible_for_gifting_assistant_in_zero_pane":false,"in_cart_count":0,"page_type":"view_listing","is_desktop_mini_favorites_operational_enabled":false,"clickable_nav":true,"has_dropdown":true,"add_vintage_node":false,"images_in_l2":false,"recs":[],"mweb_full_screen_search_dropdown":false,"relocate_cat_nav":false,"is_eligible_for_refinement_pills_in_autosuggest":false,"is_eligible_for_gifting_assistant_in_auto_suggest":false,"mott_version":"1370f30","taxonomy_version":"26.03.1","taxonomy_color":"green","catnav_show_sales":false,"catnav_gift_guide":"off","gifting_catnav_flyout_js":false,"should_show_registry_on_nav":false,"should_use_gifting_taxos_in_nav_flyout":false,"airgap_url":"https:\/\/transcend-cdn.com\/cm\/ac71e058-41b7-4026-b482-3d9b8e31a6d0\/airgap.js","airgap_bundle":"control_bundle","google_tag_manager_async_enabled":false,"forced_data_regimes":"","has_forced_data_regimes":false,"is_eligible_to_bucket_for_listing_page_prefetch":true,"is_eligible_for_prefetch_lp_with_speculation_rules":false,"speculation_rules_hover_delay_ms":1000,"speculation_rules_prerender_until_script":false,"all_purposes":["Advertising"],"all_regimes":["us-gpc","consent-prompt","minimal-cookie-banner","GDPR","do-not-sell-or-share","Unknown","rest-of-world-default"],"default_consent_expiry":518400,"should_disable_advertising":false,"applicable_purposes":["Advertising"],"shown_via_dialog_manager":false,"seller_is_viewing_own_listing":false,"listingId":4570646531,"listing_id":4570646531,"listing_price":24,"shopId":66800860,"shop_id":66800860,"shop_name":"FoggySnailStudio","shop_owner_user_id":1260270518,"custom_orders_listings2":true,"is_listing_preview":false,"checkout_decorator":"","was_landing_from_external_referrer":false,"should_collapse_neighbors":false,"should_open_single_content_toggle":false,"is_logged_in":false,"referring_listing_id":4570646531,"address_formats":{"0":{"postal_code_type":"postal","postal_code_pattern":null,"postal_code_placeholder":"","country_iso_code":"ZZ"},"55":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"AF"},"306":{"postal_code_type":"postal","postal_code_pattern":"22\\d{3}","postal_code_placeholder":"","country_iso_code":"AX"},"57":{"postal_code_type":"Postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"AL"},"95":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"DZ"},"250":{"postal_code_type":"zip","postal_code_pattern":"(96799)(?:[ \\-](\\d{4}))?","postal_code_placeholder":"","country_iso_code":"AS"},"228":{"postal_code_type":"postal","postal_code_pattern":"AD[1-7]0\\d","postal_code_placeholder":"","country_iso_code":"AD"},"251":{"postal_code_type":"postal","postal_code_pattern":"(?:AI-)?2640","postal_code_placeholder":"","country_iso_code":"AI"},"59":{"postal_code_type":"postal","postal_code_pattern":"((?:[A-HJ-NP-Z])?\\d{4})([A-Z]{3})?","postal_code_placeholder":"","country_iso_code":"AR"},"60":{"postal_code_type":"postal","postal_code_pattern":"(?:37)?\\d{4}","postal_code_placeholder":"","country_iso_code":"AM"},"61":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"3393","country_iso_code":"AU"},"62":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"AT"},"63":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"AZ"},"232":{"postal_code_type":"postal","postal_code_pattern":"(?:^|\\b)(?:1[0-2]|[1-9])\\d{2}(?:$|\\b)","postal_code_placeholder":"","country_iso_code":"BH"},"68":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"BD"},"237":{"postal_code_type":"Postal","postal_code_pattern":"BB\\d{5}","postal_code_placeholder":"","country_iso_code":"BB"},"71":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"BY"},"65":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"BE"},"225":{"postal_code_type":"postal","postal_code_pattern":"[A-Z]{2} ?[A-Z0-9]{2}","postal_code_placeholder":"","country_iso_code":"BM"},"76":{"postal_code_type":"Postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"BT"},"70":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"BA"},"74":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}-?\\d{3}","postal_code_placeholder":"","country_iso_code":"BR"},"255":{"postal_code_type":"postal","postal_code_pattern":"BBND 1ZZ","postal_code_placeholder":"","country_iso_code":"IO"},"231":{"postal_code_type":"postal","postal_code_pattern":"VG\\d{4}","postal_code_placeholder":"","country_iso_code":"VG"},"75":{"postal_code_type":"postal","postal_code_pattern":"[A-Z]{2} ?\\d{4}","postal_code_placeholder":"","country_iso_code":"BN"},"69":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"BG"},"135":{"postal_code_type":"postal","postal_code_pattern":"\\d{5,6}","postal_code_placeholder":"","country_iso_code":"KH"},"79":{"postal_code_type":"postal","postal_code_pattern":"[ABCEGHJKLMNPRSTVXY]\\d[ABCEGHJ-NPRSTV-Z] ?\\d[ABCEGHJ-NPRSTV-Z]\\d","postal_code_placeholder":"A1A 1A1","country_iso_code":"CA"},"222":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"CV"},"247":{"postal_code_type":"postal","postal_code_pattern":"KY\\d-\\d{4}","postal_code_placeholder":"","country_iso_code":"KY"},"81":{"postal_code_type":"postal","postal_code_pattern":"\\d{7}","postal_code_placeholder":"","country_iso_code":"CL"},"82":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"CN"},"257":{"postal_code_type":"postal","postal_code_pattern":"6798","postal_code_placeholder":"","country_iso_code":"CX"},"258":{"postal_code_type":"postal","postal_code_pattern":"6799","postal_code_placeholder":"","country_iso_code":"CC"},"86":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"CO"},"87":{"postal_code_type":"postal","postal_code_pattern":"\\d{4,5}|\\d{3}-\\d{4}","postal_code_placeholder":"","country_iso_code":"CR"},"118":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"HR"},"88":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"CU"},"89":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"CY"},"90":{"postal_code_type":"postal","postal_code_pattern":"\\d{3} ?\\d{2}","postal_code_placeholder":"","country_iso_code":"CZ"},"93":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"DK"},"94":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"DO"},"96":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"EC"},"97":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"EG"},"187":{"postal_code_type":"postal","postal_code_pattern":"CP [1-3][1-7][0-2]\\d","postal_code_placeholder":"CP 1101","country_iso_code":"SV"},"100":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"EE"},"101":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"ET"},"262":{"postal_code_type":"postal","postal_code_pattern":"FIQQ 1ZZ","postal_code_placeholder":"","country_iso_code":"FK"},"241":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}","postal_code_placeholder":"","country_iso_code":"FO"},"102":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"FI"},"103":{"postal_code_type":"postal","postal_code_pattern":"\\d{2} ?\\d{3}","postal_code_placeholder":"75000","country_iso_code":"FR"},"115":{"postal_code_type":"postal","postal_code_pattern":"9[78]3\\d{2}","postal_code_placeholder":"","country_iso_code":"GF"},"263":{"postal_code_type":"postal","postal_code_pattern":"987\\d{2}","postal_code_placeholder":"","country_iso_code":"PF"},"106":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"GE"},"91":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"80331","country_iso_code":"DE"},"226":{"postal_code_type":"postal","postal_code_pattern":"GX11 1AA","postal_code_placeholder":"","country_iso_code":"GI"},"112":{"postal_code_type":"postal","postal_code_pattern":"\\d{3} ?\\d{2}","postal_code_placeholder":"104 31","country_iso_code":"GR"},"113":{"postal_code_type":"postal","postal_code_pattern":"39\\d{2}","postal_code_placeholder":"","country_iso_code":"GL"},"265":{"postal_code_type":"postal","postal_code_pattern":"9[78][01]\\d{2}","postal_code_placeholder":"","country_iso_code":"GP"},"266":{"postal_code_type":"zip","postal_code_pattern":"(969(?:[12]\\d|3[12]))(?:[ \\-](\\d{4}))?","postal_code_placeholder":"","country_iso_code":"GU"},"114":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"GT"},"305":{"postal_code_type":"postal","postal_code_pattern":"GY\\d[\\dA-Z]? ?\\d[ABD-HJLN-UW-Z]{2}","postal_code_placeholder":"","country_iso_code":"GG"},"108":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}","postal_code_placeholder":"","country_iso_code":"GN"},"110":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"GW"},"119":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"HT"},"267":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"HM"},"268":{"postal_code_type":"postal","postal_code_pattern":"00120","postal_code_placeholder":"","country_iso_code":"VA"},"117":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"HN"},"120":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"HU"},"126":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}","postal_code_placeholder":"","country_iso_code":"IS"},"122":{"postal_code_type":"pin","postal_code_pattern":"^[1-9][0-9]{5}$","postal_code_placeholder":"110001","country_iso_code":"IN"},"121":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"ID"},"124":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}-?\\d{5}","postal_code_placeholder":"","country_iso_code":"IR"},"125":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"IQ"},"123":{"postal_code_type":"eircode","postal_code_pattern":null,"postal_code_placeholder":"","country_iso_code":"IE"},"269":{"postal_code_type":"postal","postal_code_pattern":"IM\\d[\\dA-Z]? ?\\d[ABD-HJLN-UW-Z]{2}","postal_code_placeholder":"","country_iso_code":"IM"},"127":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}(?:\\d{2})?","postal_code_placeholder":"","country_iso_code":"IL"},"128":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"50100","country_iso_code":"IT"},"131":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}-?\\d{4}","postal_code_placeholder":"100-0001","country_iso_code":"JP"},"307":{"postal_code_type":"postal","postal_code_pattern":"JE\\d[\\dA-Z]? ?\\d[ABD-HJLN-UW-Z]{2}","postal_code_placeholder":"","country_iso_code":"JE"},"130":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"JO"},"132":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"KZ"},"133":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"KE"},"137":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"KW"},"134":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"KG"},"138":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"LA"},"146":{"postal_code_type":"postal","postal_code_pattern":"LV-\\d{4}","postal_code_placeholder":"","country_iso_code":"LV"},"139":{"postal_code_type":"postal","postal_code_pattern":"(?:\\d{4})(?: ?(?:\\d{4}))?","postal_code_placeholder":"","country_iso_code":"LB"},"143":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}","postal_code_placeholder":"","country_iso_code":"LS"},"140":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"LR"},"272":{"postal_code_type":"postal","postal_code_pattern":"948[5-9]|949[0-8]","postal_code_placeholder":"","country_iso_code":"LI"},"144":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"LT"},"145":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"LU"},"151":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"MK"},"149":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}","postal_code_placeholder":"","country_iso_code":"MG"},"159":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"MY"},"238":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"MV"},"227":{"postal_code_type":"postal","postal_code_pattern":"[A-Z]{3} ?\\d{2,4}","postal_code_placeholder":"","country_iso_code":"MT"},"274":{"postal_code_type":"zip","postal_code_pattern":"(969[67]\\d)(?:[ \\-](\\d{4}))?","postal_code_placeholder":"","country_iso_code":"MH"},"275":{"postal_code_type":"postal","postal_code_pattern":"9[78]2\\d{2}","postal_code_placeholder":"","country_iso_code":"MQ"},"239":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}(?:\\d{2}|[A-Z]{2}\\d{3})","postal_code_placeholder":"","country_iso_code":"MU"},"276":{"postal_code_type":"postal","postal_code_pattern":"976\\d{2}","postal_code_placeholder":"","country_iso_code":"YT"},"150":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"MX"},"277":{"postal_code_type":"zip","postal_code_pattern":"(9694[1-4])(?:[ \\-](\\d{4}))?","postal_code_placeholder":"","country_iso_code":"FM"},"148":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"MD"},"278":{"postal_code_type":"postal","postal_code_pattern":"980\\d{2}","postal_code_placeholder":"","country_iso_code":"MC"},"154":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"MN"},"155":{"postal_code_type":"postal","postal_code_pattern":"8\\d{4}","postal_code_placeholder":"","country_iso_code":"ME"},"147":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"MA"},"156":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"MZ"},"153":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"MM"},"160":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"NA"},"166":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"NP"},"233":{"postal_code_type":"postal","postal_code_pattern":"988\\d{2}","postal_code_placeholder":"","country_iso_code":"NC"},"167":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"3974","country_iso_code":"NZ"},"163":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"NI"},"161":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"NE"},"162":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"NG"},"282":{"postal_code_type":"postal","postal_code_pattern":"2899","postal_code_placeholder":"","country_iso_code":"NF"},"283":{"postal_code_type":"zip","postal_code_pattern":"(9695[012])(?:[ \\-](\\d{4}))?","postal_code_placeholder":"","country_iso_code":"MP"},"176":{"postal_code_type":"postal","postal_code_pattern":null,"postal_code_placeholder":"","country_iso_code":"KP"},"165":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"NO"},"168":{"postal_code_type":"postal","postal_code_pattern":"(?:PC )?\\d{3}","postal_code_placeholder":"","country_iso_code":"OM"},"169":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"PK"},"284":{"postal_code_type":"zip","postal_code_pattern":"(969(?:39|40))(?:[ \\-](\\d{4}))?","postal_code_placeholder":"","country_iso_code":"PW"},"173":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}","postal_code_placeholder":"","country_iso_code":"PG"},"178":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"PY"},"171":{"postal_code_type":"Postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"PE"},"172":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"PH"},"174":{"postal_code_type":"postal","postal_code_pattern":"\\d{2}-\\d{3}","postal_code_placeholder":"10-345","country_iso_code":"PL"},"177":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}-\\d{3}","postal_code_placeholder":"1000-205","country_iso_code":"PT"},"175":{"postal_code_type":"zip","postal_code_pattern":"(00[679]\\d{2})(?:[ \\-](\\d{4}))?","postal_code_placeholder":"","country_iso_code":"PR"},"304":{"postal_code_type":"postal","postal_code_pattern":"9[78]4\\d{2}","postal_code_placeholder":"","country_iso_code":"RE"},"180":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"RO"},"181":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"101000","country_iso_code":"RU"},"308":{"postal_code_type":"postal","postal_code_pattern":"9[78][01]\\d{2}","postal_code_placeholder":"","country_iso_code":"BL"},"286":{"postal_code_type":"postal","postal_code_pattern":"(?:ASCN|STHL) 1ZZ","postal_code_placeholder":"","country_iso_code":"SH"},"288":{"postal_code_type":"postal","postal_code_pattern":"9[78][01]\\d{2}","postal_code_placeholder":"","country_iso_code":"MF"},"289":{"postal_code_type":"postal","postal_code_pattern":"9[78]5\\d{2}","postal_code_placeholder":"","country_iso_code":"PM"},"249":{"postal_code_type":"Postal","postal_code_pattern":"VC\\d{4}","postal_code_placeholder":"","country_iso_code":"VC"},"291":{"postal_code_type":"postal","postal_code_pattern":"4789\\d","postal_code_placeholder":"","country_iso_code":"SM"},"183":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"SA"},"185":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"SN"},"189":{"postal_code_type":"postal","postal_code_pattern":"\\d{5,6}","postal_code_placeholder":"","country_iso_code":"RS"},"220":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"SG"},"191":{"postal_code_type":"postal","postal_code_pattern":"\\d{3} ?\\d{2}","postal_code_placeholder":"","country_iso_code":"SK"},"192":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"SI"},"188":{"postal_code_type":"postal","postal_code_pattern":"[A-Z]{2} ?\\d{5}","postal_code_placeholder":"","country_iso_code":"SO"},"215":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"ZA"},"294":{"postal_code_type":"postal","postal_code_pattern":"SIQQ 1ZZ","postal_code_placeholder":"","country_iso_code":"GS"},"136":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"KR"},"99":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"28013","country_iso_code":"ES"},"142":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"LK"},"184":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"SD"},"295":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"SJ"},"194":{"postal_code_type":"postal","postal_code_pattern":"[HLMS]\\d{3}","postal_code_placeholder":"","country_iso_code":"SZ"},"193":{"postal_code_type":"postal","postal_code_pattern":"^\\d{3}\\s?\\d{2}$","postal_code_placeholder":"111 22","country_iso_code":"SE"},"80":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"CH"},"204":{"postal_code_type":"postal","postal_code_pattern":"\\d{3}(?:\\d{2,3})?","postal_code_placeholder":"","country_iso_code":"TW"},"199":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"TJ"},"205":{"postal_code_type":"postal","postal_code_pattern":"\\d{4,5}","postal_code_placeholder":"","country_iso_code":"TZ"},"198":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"TH"},"164":{"postal_code_type":"postal","postal_code_pattern":"[1-9]\\d{3} ?(?:[A-RT-Z][A-Z]|S[BCE-RT-Z])","postal_code_placeholder":"1105 AW","country_iso_code":"NL"},"202":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"TN"},"203":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"TR"},"200":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"TM"},"299":{"postal_code_type":"postal","postal_code_pattern":"TKCA 1ZZ","postal_code_placeholder":"","country_iso_code":"TC"},"207":{"postal_code_type":"postal","postal_code_pattern":"^([0-8][0-9]{4}|9[0-3][0-9]{3}|94[0-8][0-9]{2}|949[0-8][0-9]|9499[0-9])$","postal_code_placeholder":"","country_iso_code":"UA"},"105":{"postal_code_type":"postal","postal_code_pattern":"^(GIR ?0AA|((AB|AL|B|BA|BB|BD|BF|BH|BL|BN|BR|BS|BT|BX|CA|CB|CF|CH|CM|CO|CR|CT|CV|CW|DA|DD|DE|DG|DH|DL|DN|DT|DY|E|EC|EH|EN|EX|FK|FY|G|GL|GY|GU|HA|HD|HG|HP|HR|HS|HU|HX|IG|IM|IP|IV|JE|KA|KT|KW|KY|L|LA|LD|LE|LL|LN|LS|LU|M|ME|MK|ML|N|NE|NG|NN|NP|NR|NW|OL|OX|PA|PE|PH|PL|PO|PR|RG|RH|RM|S|SA|SE|SG|SK|SL|SM|SN|SO|SP|SR|SS|ST|SW|SY|TA|TD|TF|TN|TQ|TR|TS|TW|UB|W|WA|WC|WD|WF|WN|WR|WS|WV|YO|ZE)(\\d[\\dA-Z]? ?\\d[ABD-HJLN-UW-Z]{2}))|BFPO ?\\d{1,4})$","postal_code_placeholder":"NW1 6XE","country_iso_code":"GB"},"209":{"postal_code_type":"zip","postal_code_pattern":"^\\d{5}(?:-\\d{4})?$","postal_code_placeholder":"12345","country_iso_code":"US"},"302":{"postal_code_type":"zip","postal_code_pattern":"96898","postal_code_placeholder":"","country_iso_code":"UM"},"208":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"UY"},"248":{"postal_code_type":"zip","postal_code_pattern":"(008(?:(?:[0-4]\\d)|(?:5[01])))(?:[ \\-](\\d{4}))?","postal_code_placeholder":"","country_iso_code":"VI"},"210":{"postal_code_type":"postal","postal_code_pattern":"\\d{6}","postal_code_placeholder":"","country_iso_code":"UZ"},"211":{"postal_code_type":"postal","postal_code_pattern":"\\d{4}","postal_code_placeholder":"","country_iso_code":"VE"},"212":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}\\d?","postal_code_placeholder":"","country_iso_code":"VN"},"224":{"postal_code_type":"postal","postal_code_pattern":"986\\d{2}","postal_code_placeholder":"","country_iso_code":"WF"},"213":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"EH"},"217":{"postal_code_type":"postal","postal_code_pattern":"\\d{5}","postal_code_placeholder":"","country_iso_code":"ZM"}},"ship_to_preference_capabilities":{"209":{"postal_code":{"is_assignable":true,"is_required":true}},"79":{"postal_code":{"is_assignable":true,"is_required":true}},"122":{"postal_code":{"is_assignable":true,"is_required":true}},"61":{"postal_code":{"is_assignable":true,"is_required":true}},"105":{"postal_code":{"is_assignable":true,"is_required":true}}},"category_id":68887416,"admin_tools_page_data":[],"currency_data":{"currency_id":840,"code":"USD","name":"United States Dollar","number_precision":2,"symbol":"$","listing_enabled":true,"browsing_enabled":true,"buyer_location_restricted":false,"is_synthetic":true,"buyer_markup_rate":0.04549999999999999877875467291232780553400516510009765625},"ads.prolist\/log_clicks_and_impressions":false,"mfg\/dovetail":true,"mfg\/buyer_facing_dovetail":true,"searchx\/4q18\/dwell_time_as_backend_event":false,"is_regulatory_buyer_disclosure_enabled":true,"machine_translation":{"mode":"disabled","listing_id":4570646531,"to_lang_code":"en-US","from_lang_code":"en-US","translated":null,"untranslated":null,"category_tags":null},"listing_fee":20,"presented_listing_fee":"USD 0.20 USD","listing_period_months":4,"apple_pay_api_version_number":12,"should_show_atc_from_listing_cards":true,"should_show_atc_from_listing_cards_mweb":false,"added_to_cart_text":"Added to cart!","speculation_rules_prefetch":false,"speculation_rules_prefetch_from_page":null,"prefetch_event_cache_key":"","init_module_dwell_logger":true,"should_log_on_back_nav":false,"should_scroll_past_anchor_listing_on_back_nav":false,"image_ids_by_listing_variation_ids":{"7036285275":8536884923,"7036285277":8488984008,"7036285281":8536885187,"7036285283":8536885423,"7036285287":8488984326,"7036285293":8488984592,"7036285295":8536885347,"7036285299":8488984464,"7086448564":8488984252,"7086448566":8536885225,"7086448568":8536885053},"should_show_scrollable_thumbnails":true,"should_show_video":true,"shouldShowThumbnails":true,"carousel_height_percentage_relative_to_width":[86.466666666666668561447295360267162322998046875,80,80,80,80,75,98.8896599583622588625075877644121646881103515625,80,80,86.3666666666666600349344662390649318695068359375,80,80,75.599999999999994315658113919198513031005859375,80],"listing_image_url":"","eligible_for_mini_collections_and_ignore_menu":false,"is_mobile_experience":false,"is_users_own_listing":false,"lp_toffers_v2_true_sale_enabled":false,"lp_toffers_v2_gamed_sale_enabled":true,"sale_ending_soon_countdown":false,"neu_buy_box_type":"offerings","klarna_osm_js":"https:\/\/js.klarna.com\/web-sdk\/v1\/klarna.js","is_eligible_for_klarna_osm":false,"supports_listing_preview":false,"ai_item_preview_enabled":false,"fyul_d2p_eligible":false,"d2p_painted_door_eligible":false,"d2p_autocrop_enabled":false,"is_variations_horizontal_clg_selects":true,"quantity_inventory_submodule_enabled":true,"should_hide_zero_quantity":true,"is_bundled_ia_fulfillment":true,"should_truncate_listing_title":true,"shop_reviews_count":174,"anchor_shop_name_to_seller_cred":false,"how_its_made_label_type":"seller_designed","product_details_content_toggle_selector":"[data-wt-content-toggle][aria-controls='content-toggle-product-details-read-more']","should_show_description_content_toggle":true,"use_shipping_variant_view":true,"shipping_section_default_open":true,"shipping_and_returns_is_eligible_for_sticky_buy_box":true,"is_postal_code_empty_on_initial_load":true,"invalid_postal_codes":{"209":["000","001","002","003","004","213","269","343","345","348","353","419","428","429","517","518","519","529","533","536","552","568","569","578","579","589","621","632","642","643","659","663","682","694","695","696","697","698","699","702","709","715","732","742","771","817","818","819","839","848","849","854","858","861","862","866","867","868","869","872","886","887","888","892","896","899","909","929","987"]},"estimated_shipping_is_eligible_for_sticky_buy_box":true,"is_eligible_for_shipping_and_returns_cleanup":true,"impact_message":{"lp_impact_narrative_banner_carbon":{"impact_name":"lp_impact_narrative_banner_carbon","impact_themes":["carbon"],"impact_audiences":["buyers"]}},"show_production_partners_content_toggle":true,"allow_reviews_debug":false,"has_appreciation_photos":false,"eligible_for_review_photo_filter_and_sort":true,"is_review_reporting_available":false,"photo_aesthetics_ranking_dataset_version":"v1","review_categorical_tags_enabled":true,"review_hide_sort_by_prefix":true,"deep_dive_sheet_position":"bottom","should_show_pcv_in_deep_dive":false,"is_experience_quality_pilot_web":false,"is_rating_calculation_explainer_enabled":false,"time_utils_formats":{"default":{"default":"%B %e, %Y","short":"%b %e, %Y","short_no_leading_zeros":"%b %e, %Y","short_dow":"%a, %b %e, %Y","hourminute":"%l:%M%P","hourminutecap":"%l:%M %p","hourminutetz":"%l:%M%P %Z","shorthourminute":"%l:%M","hour":"%l%P","daymonth":"%b %e","daymonthyear":"%b %e, %Y","daylongmonth":"%B %e","long":"%B %e, %Y","short_time":"%b %e, %Y %R %Z","twoline":"%b %e\n%Y ","numerical":"%m\/%d\/%Y","yyyy_mm_dd":"%Y-%m-%d","monthyear":"%B %Y","monthyear_twoline":"%B\n%Y","monthyearshort":"%b %Y","month_day_year_short":"%m\/%d\/%y","dow_month_date":"%a %b %e","dow_month_date_conversation":"%a, %b %e","month":"%b","longmonth":"%B","day":"%e","year":"%Y","longmonthyear":"%B %Y"}},"time_utils_locale":{"months":["January","February","March","April","May","June","July","August","September","October","November","December"],"shortMonths":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],"days":["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"shortDays":["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],"AM":"AM","am":"am","PM":"PM","pm":"pm"},"mys_should_show_shop_reviews":true,"mys_shop_reviews_show_disclaimer":false,"mys_shop_reviews_update_header_copy":false,"mys_shop_reviews_simplify_review_names":true,"mys_shop_reviews_show_review_actions":false,"load_user_faves_option":true,"update_many_faves_option":true,"is_async_only_faves_option":false,"guest_favorites_enabled":true,"collection_count":0,"has_gift_lists":false,"favorites_key":"","use_clearer_privacy_description":true,"conditional_sale_interstitial":true,"google_client_id":"296956783393-2d8r0gljo87gjmdpmvkgbeasdmelq33e.apps.googleusercontent.com","show_one_tap_modal":false,"is_gift_guide_flyout_enabled":false,"should_hide_sub_nav":true,"should_show_breadcrumbs":true});
        })();
    </script>

        <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/bootstrap/listings3/main.CPApfI-b.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common__listing__runtime-helpers.Bf2he-t8.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/rolldown-runtime.VZO7guw5.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common__listing__node_modules.DnTSluUA.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common__listing__web-toolkit.CL1LW-l7.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common/utility/modules/isTouchSupported.BqVYF4_j.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/modules/Api/src/TsClient/constraintGuards.B07ZrQFS.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/addeli/DetectAdBlocker.1wjrl8so.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/util/unicode_regexp.BROzVw2X.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/modules/Loyalty/src/SharedComponents/Events.DJlq6pJc.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/neu/collection_list.Cqhz87X3.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/apiv3/MemberClient/cartsAddListing.Cq0-5-a3.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/neu/common/appears_logger.Dof74RRe.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/buyer_ads/section_popover.DZb22zd4.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common/etsy.timeutils.CcWoOaUB.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/listing-page/make-an-offer/Constants.nmuAUpae.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/neu/update_lists.CK3C9hFj.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/util/contains.B5EZkcAR.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/seller-platform/util/Decoder.B3XKFlkp.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/util/EtsyFetchHttpError.Dp2TI29L.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/util/arrayUnique.Cdg1-yss.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/common__listing__etsicon.i-M48RDg.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/modules/ListingPage/src/ListingInventoryVariations/Field/index.DYGG3Bv9.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/modules/ListingPage/src/ListingInventoryVariations/ListingVariationsWrapper.CCAIkZZH.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/modules/ListingPage/src/SellerFundedOffers/Signals/index.BF2MArLa.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/collage/web-components/lazy-loader.BNKy3H6n.js" as="script" fetchpriority="low">
    <link rel="modulepreload" href="https://www.etsy.com/ac/viteEightB/js/en-US/listzilla/report_overlay.DjYC5vIT.js" as="script" fetchpriority="low">


<script nonce="2EpxRe8ra4H5x4kagoqWdF4H">(function() {
var asyncAvailable = true;
try {
    eval("async () => {}");
} catch(e) {
    asyncAvailable = false;
}

var falseUA = !asyncAvailable;

var clientloggerIsEnabled = true;
if (clientloggerIsEnabled) {
    if (falseUA) {
        new Image().src = '/clientlog?falseua=1';
    }
    if (window.__etsy_logging && window.__etsy_logging.bots && (window.__etsy_logging.bots.isBot || window.__etsy_logging.bots.botCheck.length > 0)) {
        new Image().src = '/clientlog?feisbot=1&bot_check=' + encodeURIComponent(JSON.stringify(window.__etsy_logging.bots.botCheck));
    }
}

})();</script>

   <script src="https://www.etsy.com/ac/viteEightB/js/en-US/bootstrap/listings3/main.CPApfI-b.js" type="module" nonce="2EpxRe8ra4H5x4kagoqWdF4H" crossorigin defer></script>

        <main id="content">
            <div class="wt-mt-xs-2">
    <div data-ui="listing-breadcrumbs" class="wt-hide-xs wt-show-lg breadcrumb_nav">
    <div data-ui="cat-nav" id="desktop-category-nav" class="cat-nav  v2-toolkit-cat-nav wt-ml-xs-0 wt-mr-xs-0">
        <div class="wt-text-caption wt-position-relative wt-z-index-5 wt-pt-xs-2">
                <div class="wt-grid wt-body-max-width wt-pl-xs-2 wt-pr-xs-2 wt-pl-md-4 wt-pr-md-4 wt-pl-lg-6 wt-pr-lg-6">
                <ul class="wt-list-unstyled wt-grid__item-xs-12 wt-body-max-width wt-display-flex-xs wt-justify-content-center" data-menu-ui="menubar" data-ui="top-nav-category-list">
                        <li data-ui="list-item-breadcrumbs" class="top-nav-item wt-sem-text-primary wt-text-body-small--tight wt-pb-xs-2">
                            <a data-breadcrumb-link data-menu-ui="menuitem" tabindex="0" href="https://www.etsy.com/?ref=catnav_breadcrumb-home">Homepage</a>
                                <span class="etsy-icon arrow-separator wt-sem-text-primary wt-icon--smallest-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
                        </li>
                        <li data-ui="list-item-breadcrumbs" class="top-nav-item wt-sem-text-primary wt-text-body-small--tight wt-pb-xs-2">
                            <a data-breadcrumb-link data-menu-ui="menuitem" tabindex="0" href="https://www.etsy.com/c/clothing?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=catnav_breadcrumb-0&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1">Clothing</a>
                                <span class="etsy-icon arrow-separator wt-sem-text-primary wt-icon--smallest-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
                        </li>
                        <li data-ui="list-item-breadcrumbs" class="top-nav-item wt-sem-text-primary wt-text-body-small--tight wt-pb-xs-2">
                            <a data-breadcrumb-link data-menu-ui="menuitem" tabindex="0" href="https://www.etsy.com/c/clothing/gender-neutral-adult-clothing?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=catnav_breadcrumb-1&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1">Gender-Neutral Adult Clothing</a>
                                <span class="etsy-icon arrow-separator wt-sem-text-primary wt-icon--smallest-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
                        </li>
                        <li data-ui="list-item-breadcrumbs" class="top-nav-item wt-sem-text-primary wt-text-body-small--tight wt-pb-xs-2">
                            <a data-breadcrumb-link data-menu-ui="menuitem" tabindex="0" href="https://www.etsy.com/c/clothing/gender-neutral-adult-clothing/tops-and-tees?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=catnav_breadcrumb-2&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1">Tops & Tees</a>
                                <span class="etsy-icon arrow-separator wt-sem-text-primary wt-icon--smallest-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
                        </li>
                        <li data-ui="list-item-breadcrumbs" class="top-nav-item wt-sem-text-primary wt-text-body-small--tight wt-pb-xs-2">
                            <a data-breadcrumb-link data-menu-ui="menuitem" tabindex="0" href="https://www.etsy.com/c/clothing/gender-neutral-adult-clothing/tops-and-tees/tshirts?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=catnav_breadcrumb-3&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1">T-shirts</a>
                        </li>
                </ul>
                <span class="active-nav-item-indicator wt-position-absolute wt-display-inline-block" data-ui="active-nav-item-indicator"></span>
        </div>
        </div>
    </div>
</div>
    </div>


<div data-opt-restriction-region></div>



<div data-selector="listing-page-content" class="content-wrap listing-page-content">

    

    

    <div class="listing-page-content-container-wider wt-horizontal-center">
        <div class="wt-pal-grid-pt-xs-400 wt-pal-grid-pt-lg-600">
            <div id="listing-right-column" class="lp-wider-info-column">

                <div>
                    <div class="body-wrap wt-body-max-width wt-display-flex-md wt-flex-direction-column-xs">
                        <div class="image-col wt-order-xs-1
                            wt-pal-grid-mb-xs-200 wt-pal-grid-mb-lg-800 wt-sem-pl-page-margin wt-sem-pr-page-margin wt-pal-grid-pr-lg-400 wt-pal-grid-pr-xl-1000
                            ">
                            <div class="wt-flex-lg-6">
                                <div class="lp-image-eyebrow wt-pal-grid-mb-xs-200">
    <a href="https://www.etsy.com/search?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=return_to_search&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1&q=shirt+gifts" class="wt-arrow-link wt-arrow-link--back wt-sem-text-secondary wt-text-caption" alt="Back to search results" rel="nofollow">Back to search results</a>
</div>

<div class="image-wrapper wt-position-relative carousel-container-responsive" id="photos">
        
            <div data-listing-page-badge
                style="margin-left: 78px; "
                class="wt-position-absolute wt-z-index-2 wt-position-top wt-position-left wt-mt-xs-1"
            >
                <div data-appears-component-name="web_listing_badge" data-appears-event-data='{"signal_identifier":"bestseller","region_id":40,"region_identifier":"web_listing_badge","page_or_screen":"listing","listing_id":4570646531}'>
<div id="bestseller" data-signal-popover-container>
    <clg-popover position="bottom-start"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><slot name="trigger" x-on:slotchange="TRIGGER_SLOT_CHANGED"></slot>
<clg-float arrow data-testid="float"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><div class="clg-float">
    <slot name="anchor" x-on:slotchange="ANCHOR_CHANGE"></slot>
    <span class="clg-float__hover-bridge"></span>
    <div
        class="clg-float__popup"
        data-testid="popup"
        popover="manual"
        role="presentation"
        hidden
    >
        <slot></slot>
        <div class="clg-float__arrow" placement="anchor"></div>
    </div>
</div>
</template>
    <div class="clg-popover__body" role="dialog" aria-labelledby="title" tabindex="-1">
        <div class="clg-popover__header">
            <slot name="title" id="title"></slot>
            <clg-icon-button class="clg-popover__dismiss-btn" size="small" variant="transparent" label="Close" x-on:click="CLOSE" data-testid="dismiss-btn"><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/>
<button class="clg-icon-button" data-button-root type="button"
    
    aria-label="Close" x-on:pointerup="RELEASE">
    <slot></slot>

</button>
</template>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="close" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path d="M17.836 3.768A1 1 0 0 1 19.286 3.73L20.27 4.714A1 1 0 0 1 20.232 6.164L13.742 12 20.232 17.836A1 1 0 0 1 20.27 19.286L19.287 20.27A1 1 0 0 1 17.836 20.232L12 13.742 6.165 20.232A1 1 0 0 1 4.713 20.27L3.73 19.287A1 1 0 0 1 3.768 17.836L10.258 12 3.767 6.165A1 1 0 0 1 3.73 4.714L4.713 3.73A1 1 0 0 1 6.165 3.768L12 10.258z"/></svg>
            </clg-icon-button>
        </div>
        <slot></slot>
    </div>
</clg-float>
</template>
        <button slot="trigger" type="button" class="clg-trigger--underline">
            <clg-signal variant="strong" color="trust" size="large"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-signal">
  <slot name="icon"></slot>
  <slot></slot>
</span>
</template>
                    <div slot="icon">
                        <clg-icon name="bestseller" size="smaller" /><template shadowrootmode="open"><style>:host{box-sizing:border-box}:host *,:host ::after,:host ::before{box-sizing:inherit}:host([hidden]:not([hidden=until-found])),[hidden]:not([hidden=until-found]){display:none!important}svg{display:block;fill:var(--clg-icon-fill-color,currentColor);height:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));width:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));aspect-ratio:1/1}</style><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.001 9A7 7 0 1 1 12 23.001 7 7 0 0 1 12 9M12.431 11.534A.47.47 0 0 0 11.569 11.534L11.373 11.986 11.372 11.989 10.552 13.896A.33.33 0 0 1 10.281 14.092L9.384 14.174 7.721 14.33A.471.471 0 0 0 7.453 15.151L8.71 16.255 8.709 16.254 9.308 16.779A.5.5 0 0 1 9.466 17.266L9.29 18.042 8.923 19.674A.47.47 0 0 0 9.623 20.182L11.744 18.922A.5.5 0 0 1 12.255 18.921L14.378 20.181A.47.47 0 0 0 15.078 19.674L14.52 17.2A.39.39 0 0 1 14.643 16.823L15.29 16.253 16.547 15.152A.471.471 0 0 0 16.279 14.33L14.615 14.174H14.614L13.822 14.103A.5.5 0 0 1 13.409 13.802L12.627 11.988V11.987L12.626 11.986z"/><path d="M6.867 1A2 2 0 0 1 8.583 1.97L12.1 7.83A.112.112 0 0 1 12 8C10.16 8 8.464 8.622 7.112 9.667A.53.53 0 0 1 6.34 9.543L2.435 3.295A1.5 1.5 0 0 1 2.205 2.515Q2.203 2.417 2.214 2.32A1.51 1.51 0 0 1 3.288 1.058Q3.387 1.028 3.49 1.015L3.706 1zM20.294 1A1.5 1.5 0 0 1 21.565 3.295L17.66 9.543A.53.53 0 0 1 16.887 9.667 8 8 0 0 0 15.007 8.586.5.5 0 0 1 14.757 8.374L13.32 5.98A.5.5 0 0 1 13.32 5.465L15.418 1.971A2 2 0 0 1 17.133 1z"/></svg></div>
</template>
                    </div>

                Bestseller
            </clg-signal>
        </button>
        <div class="wt-text-body-small">This item has had a high sales volume over the past 6 months.</div>
    </clg-popover>
</div>
</div>
            </div>

    
        <button
            class="btn--focus  wt-position-absolute wt-btn wt-btn--light wt-btn--small wt-z-index-2
            wt-btn--filled wt-btn--icon wt-btn--fixed-floating wt-position-right wt-mr-xs-2 wt-mt-xs-2
            "
            data-ui="favorite-listing-button"
            data-listing-id="4570646531"
            data-accessible-btn-fave
            data-favorite-label="Add to Favorites"
            data-favorited-label="Remove from Favorites"
            data-favorited-confirmation="Saved to Favorites"
            data-unfavorited-confirmation="Removed from Favorites"
            
            
            data-always-show="true"
            
            
            
        >
            <div class="favorite-listing-button-icon-container should-animate "
                 data-source="lp_image_carousel" 
                data-btn-fave
                data-neu-fave
                data-favorite-icon-container
            >
                <span class="etsy-icon &#10;                    &#10;                    &#10;                        &#10;                        &#10;                            wt-display-block&#10;                        &#10;                    " data-not-favorited-icon=""><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M17.54 4Q19.195 4 20.437 4.76A5.05 5.05 0 0 1 22.338 6.82Q23 8.122 23 9.73L22.987 10.177Q22.9 11.72 22.214 12.9L22.01 13.231A8 8 0 0 1 20.288 15.164C19.528 15.772 18.326 16.5 17 17.35 15.443 18.339 13.576 19.607 12.456 20.905L12.41 20.953A.62.62 0 0 1 11.59 20.953L11.546 20.904C10.435 19.615 8.605 18.37 7 17.35 5.84 16.606 4.774 15.957 4.017 15.399L3.712 15.163A8 8 0 0 1 1.989 13.231L1.786 12.901Q1.1 11.72 1.013 10.177L1 9.729Q1.001 8.122 1.661 6.82 2.24 5.68 3.261 4.958L3.563 4.76Q4.803 4 6.462 4L6.71 4.004C9.26 4.094 10.789 5.547 12 7 13.25 5.5 14.745 4 17.54 4M17.54 6.5C14.79 6.5 13.206 8.757 12.345 10.335A.395.395 0 0 1 11.654 10.335C10.794 8.757 9.21 6.5 6.461 6.5 5.84 6.5 5.378 6.622 5.017 6.809L4.867 6.893C4.437 7.156 4.121 7.496 3.891 7.95 3.644 8.44 3.5 9.016 3.5 9.73 3.5 10.57 3.679 11.179 3.946 11.644A5.7 5.7 0 0 0 5.273 13.212L5.525 13.404C6.155 13.867 7.085 14.434 8.343 15.24L8.956 15.635C9.922 16.264 11.02 17.02 12.001 17.862 13.211 16.826 14.592 15.918 15.657 15.24 17.096 14.32 18.103 13.71 18.727 13.212 19.224 12.812 19.667 12.3 20.053 11.644 20.32 11.179 20.5 10.57 20.5 9.729 20.5 9.016 20.356 8.44 20.11 7.95L20.018 7.785A2.5 2.5 0 0 0 19.289 6.995L19.133 6.893C18.75 6.658 18.248 6.5 17.539 6.5"/></svg></span>
                <span class="etsy-icon  wt-text-favorite-heart&#10;                    &#10;                    &#10;                        &#10;                        &#10;                            wt-display-none&#10;                        &#10;                    " data-favorited-icon=""><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.54 4Q19.195 4 20.437 4.76A5.05 5.05 0 0 1 22.338 6.82Q23 8.122 23 9.73C23 10.945 22.735 12 22.214 12.9A8.1 8.1 0 0 1 20.288 15.164C19.528 15.772 18.326 16.5 17 17.35 15.443 18.339 13.576 19.607 12.456 20.905A.614.614 0 0 1 11.545 20.905C10.435 19.615 8.605 18.37 7 17.35 5.674 16.499 4.472 15.772 3.712 15.164A8.1 8.1 0 0 1 1.786 12.901C1.265 12.001 1 10.945 1 9.73Q1.001 8.122 1.661 6.82A5.05 5.05 0 0 1 3.563 4.76Q4.802 4 6.46 4C9.16 4 10.75 5.5 12 7 13.25 5.5 14.745 4 17.54 4"/></svg></span>
            </div>
            <span aria-hidden="true" class="icon"></span>
            <span class="wt-screen-reader-only" data-a11y-label>
                
                Add to Favorites
            </span>
            </button>
        
    

    <div class="listing-page-image-carousel-component wt-display-flex-xs wt-mb-lg-2 wt-mb-sm-8"
        data-component="listing-page-image-carousel"
        data-palette-listing-id="4570646531"
        data-shop-id="66800860"
    >

    <div class="image-carousel-container wt-position-relative wt-flex-xs-6 wt-order-xs-2
                
                show-scrollable-thumbnails">

        <ul class="wt-list-unstyled  wt-position-relative carousel-pane-list"
            style="padding-top: 86.4666666667%;"
            data-carousel-pane-list
            tabindex="0">
                    <li class=" wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="0"
                        data-image-id="8536885423"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Brown Comfort Colors t-shirt with duck wearing hat, holding saw and wood, saying &quot;Off to make more sawdust.&quot;"
                            data-carousel-first-image
                            data-perf-group="main-product-image"
                            src="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_794xN.8536885423_r5bq.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_794xN.8536885423_r5bq.jpg 1x, https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_1588xN.8536885423_r5bq.jpg 2x"
                            fetchpriority="high"
                            data-original-image-width="3000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_fullxfull.8536885423_r5bq.jpg"
                            data-index="0"
                        />
                    </li>
                        <li class="wt-display-none wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane no-zoom "
                            data-carousel-pane
                            data-video-pane
                            data-no-zoom
                            data-index="1"
                        >
                            <div class="wt-width-full wt-height-full">
                                
    <div data-clg-id="WtSpinner" class="wt-spinner wt-spinner--02 wt-mt-xs-0 wt-vertical-center wt-display-none" aria-live="assertive" data-video-loading-icon="" aria-hidden="true">
        <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle fill="transparent" cx="24" cy="24" r="21"/></svg></span>
        Loading
    </div>

                                <video id="listing-video-1"
                                      muted
                                      controls
                                      preload="none"
                                      class="wt-horizontal-center wt-vertical-center listing-video-responsive-container wt-rounded"
                                      aria-label="Product video"
                                      data-grid-position="1"
                                >
                                        <source src="https://v.etsystatic.com/e/videos/7b14/4707690a-2537-4e94-9b97-1fdae63ba467/vid_v1.mp4" type="video/mp4">
                                </video>
                                <div
                                    class="video-play-overlay wt-display-none"
                                    data-video-play-overlay
                                >
                                    <div
                                        class="wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full wt-display-flex-xs wt-justify-content-center wt-align-items-center"
                                    >
                                        <div class="video-play-overlay-icon wt-circle wt-overflow-hidden wt-sem-bg-elevation-0 wt-p-xs-2 wt-shadow-elevation-3">
                                            <clg-icon name="play" size="largest"><template shadowrootmode="open"><style>:host{box-sizing:border-box}:host *,:host ::after,:host ::before{box-sizing:inherit}:host([hidden]:not([hidden=until-found])),[hidden]:not([hidden=until-found]){display:none!important}svg{display:block;fill:var(--clg-icon-fill-color,currentColor);height:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));width:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));aspect-ratio:1/1}</style><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.875 11.35A.75.75 0 0 1 21.875 12.65L7.625 20.876A.75.75 0 0 1 6.5 20.227V3.773A.75.75 0 0 1 7.625 3.123z"/></svg></div>
</template></clg-icon>
                                        </div>
                                    </div>
                                </div>
                                <div data-video-error-state class="wt-display-none wt-vertical-center wt-text-center-xs" aria-hidden="true" aria-role="alert">
                                    <p class="wt-text-body">
                                        Hm, we’re having trouble loading this video.
                                    </p>
                                    <p class="wt-text-caption">
                                        Try to refresh the page or come back later.
                                    </p>
                                </div>
                            </div>
                        </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="2"
                        data-image-id="8536885347"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Ivory t-shirt with a duck graphic holding a saw and wood, saying &quot;Off to make more sawdust.&quot;"
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_794xN.8536885347_rzg2.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_794xN.8536885347_rzg2.jpg 1x, https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_1588xN.8536885347_rzg2.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="3000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_fullxfull.8536885347_rzg2.jpg"
                            data-index="2"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="3"
                        data-image-id="8536885225"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="T-shirt with goose wearing hat holding lumber and saw, text reads &quot;Off to make more sawdust&quot;."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_794xN.8536885225_82bh.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_794xN.8536885225_82bh.jpg 1x, https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_1588xN.8536885225_82bh.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="3000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_fullxfull.8536885225_82bh.jpg"
                            data-index="3"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="4"
                        data-image-id="8536885187"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Crewneck sweatshirt with a goose holding a saw and wood, text &quot;Off to make more sawdust&quot;."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_794xN.8536885187_7hk2.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_794xN.8536885187_7hk2.jpg 1x, https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_1588xN.8536885187_7hk2.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="2000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_fullxfull.8536885187_7hk2.jpg"
                            data-index="4"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="5"
                        data-image-id="8488984592"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Black t-shirt with a duck graphic and &quot;Off to make more sawdust&quot; text."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_794xN.8488984592_pppx.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_794xN.8488984592_pppx.jpg 1x, https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_1588xN.8488984592_pppx.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="3000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_fullxfull.8488984592_pppx.jpg"
                            data-index="5"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="6"
                        data-image-id="8536885053"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Light blue t-shirt with illustration of a duck wearing a hat holding wood and a saw."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_794xN.8536885053_ondt.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_794xN.8536885053_ondt.jpg 1x, https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_1588xN.8536885053_ondt.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="2000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_fullxfull.8536885053_ondt.jpg"
                            data-index="6"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="7"
                        data-image-id="8536884923"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Black sweatshirt with cartoon goose holding wood and saw, text says &quot;Off to make more sawdust.&quot;"
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_794xN.8536884923_76d6.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_794xN.8536884923_76d6.jpg 1x, https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_1588xN.8536884923_76d6.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="2882"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_fullxfull.8536884923_76d6.jpg"
                            data-index="7"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="8"
                        data-image-id="8488984464"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Pink t-shirt with text &quot;Off to make more sawdust&quot; and a duck graphic holding wood and a saw."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_794xN.8488984464_j6p3.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_794xN.8488984464_j6p3.jpg 1x, https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_1588xN.8488984464_j6p3.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="1800"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_fullxfull.8488984464_j6p3.jpg"
                            data-index="8"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="9"
                        data-image-id="8488984326"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="T-shirt with duck graphic and &quot;Off to make more sawdust&quot; text."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_794xN.8488984326_dzc2.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_794xN.8488984326_dzc2.jpg 1x, https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_1588xN.8488984326_dzc2.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="3000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_fullxfull.8488984326_dzc2.jpg"
                            data-index="9"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="10"
                        data-image-id="8488984252"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="T-shirt with a duck wearing a hat, holding wood and a saw, with text &quot;Off to make more sawdust&quot;."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_794xN.8488984252_7hzz.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_794xN.8488984252_7hzz.jpg 1x, https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_1588xN.8488984252_7hzz.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="3000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_fullxfull.8488984252_7hzz.jpg"
                            data-index="10"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="11"
                        data-image-id="8536884695"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Comfort Colors 1717 chart showing t-shirts with a duck graphic and &quot;Off to make more sawdust&quot; text."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_794xN.8536884695_rrab.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_794xN.8536884695_rrab.jpg 1x, https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_1588xN.8536884695_rrab.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="3000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_fullxfull.8536884695_rrab.jpg"
                            data-index="11"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="12"
                        data-image-id="8536884647"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Comfort Colors 1717 size chart with garment measurements in inches."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_794xN.8536884647_24q7.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_794xN.8536884647_24q7.jpg 1x, https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_1588xN.8536884647_24q7.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="2800"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_fullxfull.8536884647_24q7.jpg"
                            data-index="12"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="13"
                        data-image-id="8536884583"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Gildan 1800 Color Chart: Sweatshirts with a duck holding a chainsaw and text."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_794xN.8536884583_sh79.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_794xN.8536884583_sh79.jpg 1x, https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_1588xN.8536884583_sh79.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="3000"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_fullxfull.8536884583_sh79.jpg"
                            data-index="13"
                        />
                    </li>
                    <li class="wt-display-none  wt-position-absolute wt-width-full wt-height-full wt-position-top wt-position-left carousel-pane "
                        data-carousel-pane
                        data-index="14"
                        data-image-id="8488984008"
                        data-palette-listing-image
                    >
                        <img class="wt-max-width-full wt-horizontal-center wt-vertical-center carousel-image wt-rounded"
                            alt="Gildan 18000 unisex sweatshirt size guide table with measurements."
                            loading="lazy"
                            src="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_794xN.8488984008_f2hm.jpg"
                            srcset="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_794xN.8488984008_f2hm.jpg 1x, https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_1588xN.8488984008_f2hm.jpg 2x"
                            data-perf-group="secondary-product-image"
                            data-original-image-width="2800"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_fullxfull.8488984008_f2hm.jpg"
                            data-index="14"
                        />
                    </li>
        </ul>
            <button data-carousel-nav-button
                data-direction="prev"
                class="wt-circle wt-overflow-hidden wt-position-absolute wt-vertical-center wt-position-left wt-btn wt-btn--filled wt-btn--light wt-btn--icon wt-shadow-elevation-3 wt-ml-xs-2"
                aria-label="Previous image"
            >
                <span class="etsy-icon wt-icon wt-nudge-r-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.822 3.867A.5.5 0 0 1 15.529 3.867L16.283 4.621A.5.5 0 0 1 16.328 5.274L11.286 11.998 16.328 18.722A.5.5 0 0 1 16.283 19.376L15.528 20.13A.5.5 0 0 1 14.821 20.13L7.22 12.529A.75.75 0 0 1 7.22 11.47z"/></svg></span>
            </button>
            <button data-carousel-nav-button
                data-direction="next"
                class="wt-circle wt-overflow-hidden wt-position-absolute wt-vertical-center wt-position-right wt-btn wt-btn--filled wt-btn--light wt-btn--icon wt-shadow-elevation-3 wt-mr-xs-2"
                aria-label="Next image"
            >
                <span class="etsy-icon wt-icon wt-nudge-l-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
            </button>
    </div>

                <div>
                    <div class="carousel-pagination-item-v2 wt-position-absolute wt-position-top wt-position-left wt-z-index-9"
                        data-thumbnail-scroll-up>

                    </div>

                    <div class="carousel-pagination-item-v2 wt-position-absolute wt-position-bottom wt-position-left wt-z-index-9"
                        data-thumbnail-scroll-down>

                    </div>

                    <div class="wt-position-absolute wt-overflow-scroll wt-position-top wt-position-bottom
                        wt-position-left scroll-container-no-scrollbar"
                        data-thumbnail-scroll-container>
                <ul data-carousel-pagination-list class="wt-list-unstyled wt-display-flex-xs
                    wt-order-xs-1 wt-flex-direction-column-xs wt-align-items-flex-end">
                            <li data-carousel-pagination-item
                                data-index="0"
                                data-image-id="8536885423"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Brown Comfort Colors t-shirt with duck wearing hat, holding saw and wood, saying &quot;Off to make more sawdust.&quot;"
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_75x75.8536885423_r5bq.jpg"
                                    aria-label="product image Comfort Colors - Espresso 1 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                                <li data-carousel-pagination-item
                                    data-carousel-thumbnail-video
                                    data-index="1"
                                    data-image-id="listing-video-1"
                                    class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                    tabindex="0"
                                >
                                    <div class="wt-position-relative wt-height-full">
                                        <img class="wt-animated wt-display-none wt-max-width-full"
                                            data-carousel-thumbnail-image
                                            src=""
                                            data-src-delay="https://v.etsystatic.com/e/videos/7b14/4707690a-2537-4e94-9b97-1fdae63ba467/listing_thumbnail_v1.jpg"
                                            data-should-fade-in-on-load="true"
                                            alt="Product video"
                                        />
                                        <div data-carousel-video-icon class="wt-display-none wt-circle wt-overflow-hidden video-thumbnail-icon wt-position-top wt-position-bottom wt-position-right wt-position-left wt-sem-bg-elevation-0 wt-shadow-elevation-3">
                                            <span class="etsy-icon video-thumbnail-icon__with-image wt-position-top wt-position-bottom wt-position-right"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21.875 11.35A.75.75 0 0 1 21.875 12.65L7.625 20.876A.75.75 0 0 1 6.5 20.227V3.773A.75.75 0 0 1 7.625 3.123z"/></svg></span>
                                        </div>
                                    </div>
                                </li>

                            <li data-carousel-pagination-item
                                data-index="2"
                                data-image-id="8536885347"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Ivory t-shirt with a duck graphic holding a saw and wood, saying &quot;Off to make more sawdust.&quot;"
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_75x75.8536885347_rzg2.jpg"
                                    aria-label="product image Comfort Colors - Ivory 2 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="3"
                                data-image-id="8536885225"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="T-shirt with goose wearing hat holding lumber and saw, text reads &quot;Off to make more sawdust&quot;."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_75x75.8536885225_82bh.jpg"
                                    aria-label="product image Comfort Colors - Pepper 3 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="4"
                                data-image-id="8536885187"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Crewneck sweatshirt with a goose holding a saw and wood, text &quot;Off to make more sawdust&quot;."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_75x75.8536885187_7hk2.jpg"
                                    aria-label="product image Sweatshirt - Sand 4 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="5"
                                data-image-id="8488984592"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Black t-shirt with a duck graphic and &quot;Off to make more sawdust&quot; text."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_75x75.8488984592_pppx.jpg"
                                    aria-label="product image Comfort Colors - Black 5 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="6"
                                data-image-id="8536885053"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Light blue t-shirt with illustration of a duck wearing a hat holding wood and a saw."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_75x75.8536885053_ondt.jpg"
                                    aria-label="product image Comfort Colors - Blue Jean 6 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="7"
                                data-image-id="8536884923"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Black sweatshirt with cartoon goose holding wood and saw, text says &quot;Off to make more sawdust.&quot;"
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_75x75.8536884923_76d6.jpg"
                                    aria-label="product image Sweatshirt - Black 7 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="8"
                                data-image-id="8488984464"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Pink t-shirt with text &quot;Off to make more sawdust&quot; and a duck graphic holding wood and a saw."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_75x75.8488984464_j6p3.jpg"
                                    aria-label="product image Comfort Colors - Blossom 8 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="9"
                                data-image-id="8488984326"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="T-shirt with duck graphic and &quot;Off to make more sawdust&quot; text."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_75x75.8488984326_dzc2.jpg"
                                    aria-label="product image Comfort Colors - Moss 9 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="10"
                                data-image-id="8488984252"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="T-shirt with a duck wearing a hat, holding wood and a saw, with text &quot;Off to make more sawdust&quot;."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_75x75.8488984252_7hzz.jpg"
                                    aria-label="product image Comfort Colors - Yam 10 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="11"
                                data-image-id="8536884695"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Comfort Colors 1717 chart showing t-shirts with a duck graphic and &quot;Off to make more sawdust&quot; text."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_75x75.8536884695_rrab.jpg"
                                    aria-label="product image 11 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="12"
                                data-image-id="8536884647"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Comfort Colors 1717 size chart with garment measurements in inches."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_75x75.8536884647_24q7.jpg"
                                    aria-label="product image 12 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="13"
                                data-image-id="8536884583"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Gildan 1800 Color Chart: Sweatshirts with a duck holding a chainsaw and text."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_75x75.8536884583_sh79.jpg"
                                    aria-label="product image 13 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                            <li data-carousel-pagination-item
                                data-index="14"
                                data-image-id="8488984008"
                                class="wt-mr-xs-1 wt-mb-xs-1 wt-sem-bg-surface-informational-subtle wt-flex-shrink-xs-0 wt-rounded wt-overflow-hidden carousel-pagination-item-v2"
                                tabindex="0"
                            >
                                <img class="wt-animated wt-display-none wt-max-width-full"
                                    src=""
                                    alt="Gildan 18000 unisex sweatshirt size guide table with measurements."
                                    data-carousel-thumbnail-image
                                    data-src-delay="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_75x75.8488984008_f2hm.jpg"
                                    aria-label="product image Sweatshirt - Military Green 14 of 14"
                                    data-should-fade-in-on-load="true"
                                />
                            </li>

                </ul>
                    </div>
                </div>

        <div
    class="wt-overlay image-overlay wt-justify-content-center"
    data-image-overlay
    data-animate-out="false"
    id="image-overlay"
    role="dialog"
    aria-hidden="true"
>
    <div class="wt-display-flex-xs wt-justify-content-center wt-height-full image-overlay-main-image-container" data-overlay-modal>
<button data-clg-id="WtButton" class="wt-btn wt-btn--filled wt-btn--icon wt-btn--light wt-position-absolute wt-position-right wt-position-top wt-mt-xs-2 wt-mr-xs-2" data-wt-overlay-close="true" aria-label="close">
                <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.836 3.768A1 1 0 0 1 19.286 3.73L20.27 4.714A1 1 0 0 1 20.232 6.164L13.742 12 20.232 17.836A1 1 0 0 1 20.27 19.286L19.287 20.27A1 1 0 0 1 17.836 20.232L12 13.742 6.165 20.232A1 1 0 0 1 4.713 20.27L3.73 19.287A1 1 0 0 1 3.768 17.836L10.258 12 3.767 6.165A1 1 0 0 1 3.73 4.714L4.713 3.73A1 1 0 0 1 6.165 3.768L12 10.258z"/></svg></span>

</button>
        <div data-overlay-main-image-container class="wt-position-relative wt-mr-xl-4 wt-mr-xs-2 wt-ml-xs-2 wt-flex-grow-xs-1 wt-mb-xs-4 wt-mt-xs-10">
<button data-clg-id="WtButton" class="wt-btn wt-btn--filled wt-btn--icon wt-btn--light wt-position-absolute wt-position-left wt-vertical-center wt-shadow-elevation-3 wt-ml-xs-2" data-image-overlay-prev="true" aria-label="previous">
                        <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.822 3.867A.5.5 0 0 1 15.529 3.867L16.283 4.621A.5.5 0 0 1 16.328 5.274L11.286 11.998 16.328 18.722A.5.5 0 0 1 16.283 19.376L15.528 20.13A.5.5 0 0 1 14.821 20.13L7.22 12.529A.75.75 0 0 1 7.22 11.47z"/></svg></span>

</button>
<button data-clg-id="WtButton" class="wt-btn wt-btn--filled wt-btn--icon wt-btn--light wt-position-absolute wt-position-right wt-vertical-center wt-shadow-elevation-3 wt-mr-xs-2" data-image-overlay-next="true" aria-label="next">
                        <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>

</button>
            <ul class="wt-list-unstyled wt-overflow-hidden image-overlay-list wt-position-relative wt-vertical-center wt-display-flex-xs wt-justify-content-center"
                    style="padding-top: 86.4666666667%;"
                    data-image-overlay-list
                    tabindex="0"
                >
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="0"
                        data-image-id="8536885423"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="Brown Comfort Colors t-shirt with duck wearing hat, holding saw and wood, saying &quot;Off to make more sawdust.&quot;"
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_1140xN.8536885423_r5bq.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_1140xN.8536885423_r5bq.jpg 1x, https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_1588xN.8536885423_r5bq.jpg 2x"
                            data-original-image-width="3000"
                            data-original-image-height="2594"
                            data-index="0"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_fullxfull.8536885423_r5bq.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Comfort Colors - Espresso</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_75x75.8536885423_r5bq.jpg" alt="Brown Comfort Colors t-shirt with duck wearing hat, holding saw and wood, saying &quot;Off to make more sawdust.&quot;" class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8536885423">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8536885423">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8536885423">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                        <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full wt-rounded"
                            data-listing-image
                            
                            data-listing-video="true"
                            data-index="1"
                            data-image-id="listing-video-1"
                        >
                            
    <div data-clg-id="WtSpinner" class="wt-spinner wt-spinner--02 wt-mt-xs-0 wt-vertical-center wt-display-none" aria-live="assertive" data-overlay-video-loading-spinner="" aria-hidden="true">
        <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle fill="transparent" cx="24" cy="24" r="21"/></svg></span>
        Loading
    </div>

                        </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="2"
                        data-image-id="8536885347"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="Ivory t-shirt with a duck graphic holding a saw and wood, saying &quot;Off to make more sawdust.&quot;"
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_1140xN.8536885347_rzg2.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_1140xN.8536885347_rzg2.jpg 1x, https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_1588xN.8536885347_rzg2.jpg 2x"
                            data-original-image-width="3000"
                            data-original-image-height="3000"
                            data-index="2"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_fullxfull.8536885347_rzg2.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Comfort Colors - Ivory</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_75x75.8536885347_rzg2.jpg" alt="Ivory t-shirt with a duck graphic holding a saw and wood, saying &quot;Off to make more sawdust.&quot;" class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8536885347">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8536885347">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8536885347">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="3"
                        data-image-id="8536885225"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="T-shirt with goose wearing hat holding lumber and saw, text reads &quot;Off to make more sawdust&quot;."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_1140xN.8536885225_82bh.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_1140xN.8536885225_82bh.jpg 1x, https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_1588xN.8536885225_82bh.jpg 2x"
                            data-original-image-width="3000"
                            data-original-image-height="3000"
                            data-index="3"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_fullxfull.8536885225_82bh.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Comfort Colors - Pepper</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_75x75.8536885225_82bh.jpg" alt="T-shirt with goose wearing hat holding lumber and saw, text reads &quot;Off to make more sawdust&quot;." class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8536885225">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8536885225">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8536885225">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="4"
                        data-image-id="8536885187"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="Crewneck sweatshirt with a goose holding a saw and wood, text &quot;Off to make more sawdust&quot;."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_1140xN.8536885187_7hk2.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_1140xN.8536885187_7hk2.jpg 1x, https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_1588xN.8536885187_7hk2.jpg 2x"
                            data-original-image-width="2000"
                            data-original-image-height="2000"
                            data-index="4"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_fullxfull.8536885187_7hk2.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Sweatshirt - Sand</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_75x75.8536885187_7hk2.jpg" alt="Crewneck sweatshirt with a goose holding a saw and wood, text &quot;Off to make more sawdust&quot;." class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8536885187">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8536885187">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8536885187">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="5"
                        data-image-id="8488984592"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="Black t-shirt with a duck graphic and &quot;Off to make more sawdust&quot; text."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_1140xN.8488984592_pppx.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_1140xN.8488984592_pppx.jpg 1x, https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_1588xN.8488984592_pppx.jpg 2x"
                            data-original-image-width="3000"
                            data-original-image-height="3000"
                            data-index="5"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_fullxfull.8488984592_pppx.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Comfort Colors - Black</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_75x75.8488984592_pppx.jpg" alt="Black t-shirt with a duck graphic and &quot;Off to make more sawdust&quot; text." class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8488984592">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8488984592">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8488984592">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="6"
                        data-image-id="8536885053"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="Light blue t-shirt with illustration of a duck wearing a hat holding wood and a saw."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_1140xN.8536885053_ondt.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_1140xN.8536885053_ondt.jpg 1x, https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_1588xN.8536885053_ondt.jpg 2x"
                            data-original-image-width="2000"
                            data-original-image-height="1500"
                            data-index="6"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_fullxfull.8536885053_ondt.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Comfort Colors - Blue Jean</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_75x75.8536885053_ondt.jpg" alt="Light blue t-shirt with illustration of a duck wearing a hat holding wood and a saw." class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8536885053">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8536885053">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8536885053">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="7"
                        data-image-id="8536884923"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="Black sweatshirt with cartoon goose holding wood and saw, text says &quot;Off to make more sawdust.&quot;"
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_1140xN.8536884923_76d6.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_1140xN.8536884923_76d6.jpg 1x, https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_1588xN.8536884923_76d6.jpg 2x"
                            data-original-image-width="2882"
                            data-original-image-height="2850"
                            data-index="7"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_fullxfull.8536884923_76d6.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Sweatshirt - Black</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_75x75.8536884923_76d6.jpg" alt="Black sweatshirt with cartoon goose holding wood and saw, text says &quot;Off to make more sawdust.&quot;" class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8536884923">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8536884923">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8536884923">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="8"
                        data-image-id="8488984464"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="Pink t-shirt with text &quot;Off to make more sawdust&quot; and a duck graphic holding wood and a saw."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_1140xN.8488984464_j6p3.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_1140xN.8488984464_j6p3.jpg 1x, https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_1588xN.8488984464_j6p3.jpg 2x"
                            data-original-image-width="1800"
                            data-original-image-height="1800"
                            data-index="8"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_fullxfull.8488984464_j6p3.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Comfort Colors - Blossom</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_75x75.8488984464_j6p3.jpg" alt="Pink t-shirt with text &quot;Off to make more sawdust&quot; and a duck graphic holding wood and a saw." class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8488984464">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8488984464">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8488984464">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="9"
                        data-image-id="8488984326"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="T-shirt with duck graphic and &quot;Off to make more sawdust&quot; text."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_1140xN.8488984326_dzc2.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_1140xN.8488984326_dzc2.jpg 1x, https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_1588xN.8488984326_dzc2.jpg 2x"
                            data-original-image-width="3000"
                            data-original-image-height="3000"
                            data-index="9"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_fullxfull.8488984326_dzc2.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Comfort Colors - Moss</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_75x75.8488984326_dzc2.jpg" alt="T-shirt with duck graphic and &quot;Off to make more sawdust&quot; text." class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8488984326">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8488984326">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8488984326">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="10"
                        data-image-id="8488984252"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="T-shirt with a duck wearing a hat, holding wood and a saw, with text &quot;Off to make more sawdust&quot;."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_1140xN.8488984252_7hzz.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_1140xN.8488984252_7hzz.jpg 1x, https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_1588xN.8488984252_7hzz.jpg 2x"
                            data-original-image-width="3000"
                            data-original-image-height="2591"
                            data-index="10"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_fullxfull.8488984252_7hzz.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Comfort Colors - Yam</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_75x75.8488984252_7hzz.jpg" alt="T-shirt with a duck wearing a hat, holding wood and a saw, with text &quot;Off to make more sawdust&quot;." class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8488984252">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8488984252">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8488984252">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background"
                        data-listing-image
                        data-index="11"
                        data-image-id="8536884695"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-vertical-center"
                            alt="Comfort Colors 1717 chart showing t-shirts with a duck graphic and &quot;Off to make more sawdust&quot; text."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_1140xN.8536884695_rrab.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_1140xN.8536884695_rrab.jpg 1x, https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_1588xN.8536884695_rrab.jpg 2x"
                            data-original-image-width="3000"
                            data-original-image-height="2400"
                            data-index="11"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_fullxfull.8536884695_rrab.jpg"
                        />
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background"
                        data-listing-image
                        data-index="12"
                        data-image-id="8536884647"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-vertical-center"
                            alt="Comfort Colors 1717 size chart with garment measurements in inches."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_1140xN.8536884647_24q7.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_1140xN.8536884647_24q7.jpg 1x, https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_1588xN.8536884647_24q7.jpg 2x"
                            data-original-image-width="2800"
                            data-original-image-height="2800"
                            data-index="12"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_fullxfull.8536884647_24q7.jpg"
                        />
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background"
                        data-listing-image
                        data-index="13"
                        data-image-id="8536884583"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-vertical-center"
                            alt="Gildan 1800 Color Chart: Sweatshirts with a duck holding a chainsaw and text."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_1140xN.8536884583_sh79.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_1140xN.8536884583_sh79.jpg 1x, https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_1588xN.8536884583_sh79.jpg 2x"
                            data-original-image-width="3000"
                            data-original-image-height="2268"
                            data-index="13"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_fullxfull.8536884583_sh79.jpg"
                        />
                    </li>
                    <li class="wt-display-none wt-position-absolute wt-position-top wt-position-left wt-width-full wt-height-full skeleton-background wt-flex-direction-column-sm"
                        data-listing-image
                        data-index="14"
                        data-image-id="8488984008"
                    >
                        <img class="wt-rounded wt-overflow-hidden image-overlay-img wt-object-fit-contain wt-horizontal-center image-overlay-img-with-caption"
                            alt="Gildan 18000 unisex sweatshirt size guide table with measurements."
                            
                            data-delay-src="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_1140xN.8488984008_f2hm.jpg"
                            data-delay-srcset="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_1140xN.8488984008_f2hm.jpg 1x, https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_1588xN.8488984008_f2hm.jpg 2x"
                            data-original-image-width="2800"
                            data-original-image-height="2800"
                            data-index="14"
                            data-src-zoom-image="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_fullxfull.8488984008_f2hm.jpg"
                        />
                            <div class="wt-display-flex-xs wt-flex-wrap wt-justify-content-space-between wt-mt-xs-3 wt-align-items-center">
                                <div class="wt-display-flex-sm wt-align-items-center">
                                    <span class="wt-text-caption wt-sem-text-on-surface-dark">Item in the photo is in <strong>Color: Sweatshirt - Military Green</strong></span>
                                    <img data-delay-src="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_75x75.8488984008_f2hm.jpg" alt="Gildan 18000 unisex sweatshirt size guide table with measurements." class="wt-circle wt-overflow-hidden wt-ml-sm-2 image-overlay-caption-thumbnail">
                                </div>
                                <div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--light wt-btn--small" data-selector="image-caption-variation-selection-button" data-image-id="8488984008">
                                            Select this option

</button>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-confirmation-message" data-image-id="8488984008">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.62 6.646A.5.5 0 0 1 17.328 6.646L17.9 7.215A.5.5 0 0 1 17.94 7.88L10.906 16.786A.75.75 0 0 1 9.688 16.728L6.58 11.928A.5.5 0 0 1 6.647 11.302L7.244 10.71A.5.5 0 0 1 7.95 10.709L10.253 13.014z"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                Option selected!
                                            </p>
                                        </div>
                                    </div>

                                    <div class="wt-display-none" data-selector="image-caption-variation-selection-disabled-message" data-image-id="8488984008">
                                        <div class="wt-display-inline-flex-xs wt-p-xs-1" aria-hidden="true">
                                            <span class="wt-icon wt-sem-text-on-surface-dark wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 20C6.8 20 6.5 19.9 6.3 19.7 5.9 19.3 5.9 18.7 6.3 18.3 7.6 16.9 9.9 16 12 16 14.2 16 16.4 16.9 17.7 18.3 18.1 18.7 18.1 19.3 17.7 19.7S16.7 20.1 16.3 19.7C15.3 18.7 13.6 18 12 18S8.7 18.7 7.7 19.7C7.5 19.9 7.3 20 7 20M19.6 12.1C18.2 12.1 17 11.4 16.3 10.8 15.9 10.4 15.9 9.8 16.3 9.4S17.3 9 17.7 9.4C18 9.7 19.6 11 21.3 9.4 21.7 9 22.3 9 22.7 9.4S23.1 10.4 22.7 10.8C21.7 11.7 20.6 12.1 19.6 12.1M4.6 12.1C3.2 12.1 2 11.4 1.3 10.8.9 10.4.9 9.8 1.3 9.4S2.3 9 2.7 9.4C3 9.7 4.6 11 6.3 9.4 6.7 9 7.3 9 7.7 9.4S8.1 10.4 7.7 10.8C6.7 11.7 5.6 12.1 4.6 12.1"/></svg></span>
                                            <p class="wt-text-caption-title wt-sem-text-on-surface-dark wt-ml-xs-1">
                                                This option is sold out.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                    </li>
                <div class="wt-z-index-1 click-to-zoom-text wt-position-absolute wt-display-none"
                     data-click-to-zoom-toast>
<span data-clg-id="WtBadge" class="wt-badge wt-badge--default wt-text-body-01">
                        <span class="wt-icon wt-icon--smallest"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10.703 6.5A.5.5 0 0 1 11.201 7.045L11.031 8.97 12.954 8.799A.5.5 0 0 1 13.5 9.297V10.703A.5.5 0 0 1 12.955 11.201L11.03 11.03 11.201 12.955A.5.5 0 0 1 10.703 13.5H9.297A.5.5 0 0 1 8.799 12.955L8.97 11.03 7.045 11.201A.5.5 0 0 1 6.5 10.703V9.297A.5.5 0 0 1 7.045 8.799L8.97 8.969 8.799 7.046A.5.5 0 0 1 9.297 6.5z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.998 1.5A8.5 8.5 0 0 1 17.116 14.642L21.553 18.337A2.284 2.284 0 1 1 18.337 21.555L14.64 17.118A8.5 8.5 0 1 1 9.998 1.5M9.998 5A5 5 0 1 0 9.998 15 5 5 0 0 0 9.998 5"/></svg></span>
                    Click to zoom

</span>
                </div>
            </ul>
        </div>
            <div class="wt-overflow-y-auto wt-position-relative image-overlay-thumbnail-container wt-z-index-1 wt-pt-xs-10"
            data-thumbnail-container>
                        <ul
                            data-image-overlay-thumbnail-list
                            class="wt-z-index-1 wt-list-unstyled wt-flex-direction-row-lg wt-flex-direction-column-xs wt-display-flex-xs wt-flex-wrap wt-align-content-flex-start"
                        >
                                <li
                                    data-index="0"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536885423"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Brown Comfort Colors t-shirt with duck wearing hat, holding saw and wood, saying &quot;Off to make more sawdust.&quot;"
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/76fa2e/8536885423/il_300x300.8536885423_r5bq.jpg"
                                    />
                                </li>
                                    <li
                                        data-index="1"
                                        class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                        tabindex="0"
                                        data-image-id="listing-video-1"
                                        data-listing-video="true"
                                    >
                                        <div class="wt-position-relative wt-height-full">
                                            <img class="wt-skeleton-ui"
                                                data-carousel-thumbnail-image
                                                src="https://v.etsystatic.com/e/videos/7b14/4707690a-2537-4e94-9b97-1fdae63ba467/listing_thumbnail_v1.jpg"
                                                data-src-delay="https://v.etsystatic.com/e/videos/7b14/4707690a-2537-4e94-9b97-1fdae63ba467/listing_thumbnail_v1.jpg"
                                                alt="listing-video-1"
                                            />

                                            <div class="wt-circle wt-overflow-hidden video-thumbnail-icon wt-position-top wt-position-bottom wt-position-right wt-position-left wt-sem-bg-elevation-0 wt-shadow-elevation-3">
                                                <span class="etsy-icon video-thumbnail-icon__with-image wt-position-top wt-position-bottom wt-position-right"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21.875 11.35A.75.75 0 0 1 21.875 12.65L7.625 20.876A.75.75 0 0 1 6.5 20.227V3.773A.75.75 0 0 1 7.625 3.123z"/></svg></span>
                                            </div>
                                        </div>
                                    </li>
                                <li
                                    data-index="2"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536885347"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Ivory t-shirt with a duck graphic holding a saw and wood, saying &quot;Off to make more sawdust.&quot;"
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/0b4360/8536885347/il_300x300.8536885347_rzg2.jpg"
                                    />
                                </li>
                                <li
                                    data-index="3"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536885225"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="T-shirt with goose wearing hat holding lumber and saw, text reads &quot;Off to make more sawdust&quot;."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/6db548/8536885225/il_300x300.8536885225_82bh.jpg"
                                    />
                                </li>
                                <li
                                    data-index="4"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536885187"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Crewneck sweatshirt with a goose holding a saw and wood, text &quot;Off to make more sawdust&quot;."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/acc440/8536885187/il_300x300.8536885187_7hk2.jpg"
                                    />
                                </li>
                                <li
                                    data-index="5"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8488984592"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Black t-shirt with a duck graphic and &quot;Off to make more sawdust&quot; text."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/acd266/8488984592/il_300x300.8488984592_pppx.jpg"
                                    />
                                </li>
                                <li
                                    data-index="6"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536885053"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Light blue t-shirt with illustration of a duck wearing a hat holding wood and a saw."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/5e0316/8536885053/il_300x300.8536885053_ondt.jpg"
                                    />
                                </li>
                                <li
                                    data-index="7"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536884923"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Black sweatshirt with cartoon goose holding wood and saw, text says &quot;Off to make more sawdust.&quot;"
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/a82701/8536884923/il_300x300.8536884923_76d6.jpg"
                                    />
                                </li>
                                <li
                                    data-index="8"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8488984464"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Pink t-shirt with text &quot;Off to make more sawdust&quot; and a duck graphic holding wood and a saw."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/a46b2f/8488984464/il_300x300.8488984464_j6p3.jpg"
                                    />
                                </li>
                                <li
                                    data-index="9"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8488984326"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="T-shirt with duck graphic and &quot;Off to make more sawdust&quot; text."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/6a5606/8488984326/il_300x300.8488984326_dzc2.jpg"
                                    />
                                </li>
                                <li
                                    data-index="10"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8488984252"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="T-shirt with a duck wearing a hat, holding wood and a saw, with text &quot;Off to make more sawdust&quot;."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/8f4eb2/8488984252/il_300x300.8488984252_7hzz.jpg"
                                    />
                                </li>
                                <li
                                    data-index="11"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536884695"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Comfort Colors 1717 chart showing t-shirts with a duck graphic and &quot;Off to make more sawdust&quot; text."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/7758b9/8536884695/il_300x300.8536884695_rrab.jpg"
                                    />
                                </li>
                                <li
                                    data-index="12"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536884647"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Comfort Colors 1717 size chart with garment measurements in inches."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/ee6a37/8536884647/il_300x300.8536884647_24q7.jpg"
                                    />
                                </li>
                                <li
                                    data-index="13"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8536884583"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Gildan 1800 Color Chart: Sweatshirts with a duck holding a chainsaw and text."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/3c11bb/8536884583/il_300x300.8536884583_sh79.jpg"
                                    />
                                </li>
                                <li
                                    data-index="14"
                                    class="wt-rounded wt-overflow-hidden image-overlay-thumbnail wt-mb-xs-2"
                                    tabindex="0"
                                    data-image-id="8488984008"
                                >
                                    <img class="wt-skeleton-ui"
                                        alt="Gildan 18000 unisex sweatshirt size guide table with measurements."
                                        data-carousel-thumbnail-image
                                        loading="lazy"
                                        src="https://i.etsystatic.com/66800860/r/il/3f5fdf/8488984008/il_300x300.8488984008_f2hm.jpg"
                                    />
                                </li>
                        </ul>
            </div>
    </div>
</div>
</div>
</div>

    <div class="wt-mt-xs-3"><div class="wt-display-flex-xs wt-justify-content-flex-end">
        <clg-text-button
            variant="secondary"
            href="https://www.etsy.com/signin?from_page=https%3A%2F%2Fwww.etsy.com%2Flisting%2F4570646531%2Fwoodworker-gift-t-shirt-carpenter-diy%23report-overlay-trigger"
            size="small"
            
            
        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-button" href="https://www.etsy.com/signin?from_page=https%3A%2F%2Fwww.etsy.com%2Flisting%2F4570646531%2Fwoodworker-gift-t-shirt-carpenter-diy%23report-overlay-trigger"   >

  <span id="content" class="clg-text-button__content">
    <slot></slot>
  </span>
</a>

</template>
            <clg-icon name="flag"><template shadowrootmode="open"><style>:host{box-sizing:border-box}:host *,:host ::after,:host ::before{box-sizing:inherit}:host([hidden]:not([hidden=until-found])),[hidden]:not([hidden=until-found]){display:none!important}svg{display:block;fill:var(--clg-icon-fill-color,currentColor);height:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));width:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));aspect-ratio:1/1}</style><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5.5 2A.5.5 0 0 1 6 2.5V3.636L14.293 2.129A.6.6 0 0 1 15 2.719V5L21.293 3.856A.6.6 0 0 1 22 4.446V13.381A.5.5 0 0 1 21.59 13.873L12.53 15.52A.45.45 0 0 1 12.25 14.675L14.75 13.44A.45.45 0 0 0 14.469 12.598L6 14.136V21.5A.5.5 0 0 1 5.5 22H4.5A.5.5 0 0 1 4 21.5V2.5A.5.5 0 0 1 4.5 2z"/></svg></div>
</template></clg-icon>
            <span>Report this item to Etsy</span>
        </clg-text-button>
    </div>
<div data-wt-overlay data-report-item-overlay id="report-item-overlay" class="wt-overlay wt-display-none" role="dialog" aria-hidden="true" aria-modal="false" aria-label ="report-item-overlay-title">
        <div class="wt-overlay__modal" data-overlay-modal>
            <button class="wt-btn wt-btn--icon wt-btn--tertiary wt-btn--light wt-overlay__close-icon" data-wt-overlay-close aria-label="Close">
                <span class="etsy-icon wt-icon--smaller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.836 3.768A1 1 0 0 1 19.286 3.73L20.27 4.714A1 1 0 0 1 20.232 6.164L13.742 12 20.232 17.836A1 1 0 0 1 20.27 19.286L19.287 20.27A1 1 0 0 1 17.836 20.232L12 13.742 6.165 20.232A1 1 0 0 1 4.713 20.27L3.73 19.287A1 1 0 0 1 3.768 17.836L10.258 12 3.767 6.165A1 1 0 0 1 3.73 4.714L4.713 3.73A1 1 0 0 1 6.165 3.768L12 10.258z"/></svg></span>
            </button>
            <div data-report-item-form-container class="wt-display-none">
    <div class="wt-overlay__header report-item-step">
        <h2 class="wt-text-heading" id="report-item-overlay-title">What’s wrong with this listing?</h2>
    </div>
    <div class="wt-overlay__header report-item-step wt-display-none">
        <h3 class="wt-text-heading" id="report-item-overlay-title-more">Add more details</h3>
        <h3 class="wt-text-body-01 wt-mt-xs-3">Share more specifics to help us review this item and protect our marketplace.</h3>
    </div>
    <form data-report-item-form
          action="/add_report.php"
          method="post">
        <div class="report-item-step">
            <div class="wt-select wt-mb-xs-3">
                <select class="wt-select__element"
                        id="report-item-choices"
                        data-report-item-choices>
                    <optgroup>
                        <option value="default">Choose a reason…</option>
                        <option value="order-problem">There’s a problem with my order</option>
                        <option value="ip-policy">It uses my intellectual property without permission</option>
                        <option value="flag-item">I don’t think it meets Etsy’s policies</option>
                    </optgroup>
                </select>
                <label for="report-item-choices" class="wt-screen-reader-only">Choose a reason…</label>
            </div>
            <div data-report-choice="order-problem" id="order-problem" class="wt-display-none">
                <p class="wt-mb-xs-2 prose">The first thing you should do is contact the seller directly.</p>
                <p class="wt-mb-xs-2 ip-policy prose">If you’ve already done that, your item hasn’t arrived, or it’s not as described, you can report that to Etsy by opening a case.</p>
                <p class="wt-mb-xs-2 prose">
                    <a href="/help/article/5307" target="_blank">
                        Report a problem with an order
                    </a>
                </p>
            </div>
            <div data-report-choice="ip-policy" id="ip-policy" class="wt-display-none">
                <p class="wt-mb-xs-2 prose">We take intellectual property concerns very seriously, but many of these problems can be resolved directly by the parties involved. We suggest contacting the seller directly to respectfully share your concerns.</p>
                <p class="wt-mb-xs-2 prose">If you'd like to file an allegation of infringement, you'll need to follow the process described in our <a href='/legal/ip' target='_blank'>Copyright and Intellectual Property Policy</a>.</p>
            </div>
            <div data-report-choice="flag-item" id="flag-item" class="wt-display-none">
                <div class="wt-mb-xs-2">
                    <a href="/legal/sellers#allowed" target="_blank">
                        Review how we define handmade, vintage and supplies
                    </a>
                </div>
                <div class="wt-mb-xs-2">
                    <a href="/legal/prohibited" target="_blank">
                        See a list of prohibited items and materials
                    </a>
                </div>
                <div class="wt-mb-xs-4">
                    <a href="/legal/policy/listing-mature-content-correctly/242665462117" target="_blank">
                        Read our mature content policy
                    </a>
                </div>
                <div data-report-reason class="wt-validation">
                    <fieldset class="wt-mb-xs-4">
                        <legend class="wt-label wt-mb-xs-2">Tell us why you're reporting this item</legend>
                            <div class="wt-radio wt-mb-xs-1">
                                <input
                                        data-report-reason-input
                                        data-flag-name="not_handmade_vintage_or_craft"
                                        type="radio"
                                        class="wt-radio"
                                        id="flag_not_handmade_vintage_or_craft"
                                        name="flag_type_mnemonic"
                                        value="LISTING_GRT_T1">
                                <label for="flag_not_handmade_vintage_or_craft">It's not handmade, vintage, or craft supplies</label>
                            </div>
                            <div class="wt-radio wt-mb-xs-1">
                                <input
                                        data-report-reason-input
                                        data-flag-name="pornographic"
                                        type="radio"
                                        class="wt-radio"
                                        id="flag_pornographic"
                                        name="flag_type_mnemonic"
                                        value="OC_PORNOGRAPHY">
                                <label for="flag_pornographic">It's pornographic</label>
                            </div>
                            <div class="wt-radio wt-mb-xs-1">
                                <input
                                        data-report-reason-input
                                        data-flag-name="hate_speech_or_harassment"
                                        type="radio"
                                        class="wt-radio"
                                        id="flag_hate_speech_or_harassment"
                                        name="flag_type_mnemonic"
                                        value="OC_HATE_VIOLENT_HARMFUL">
                                <label for="flag_hate_speech_or_harassment">It's hate speech or harassment</label>
                            </div>
                            <div class="wt-radio wt-mb-xs-1">
                                <input
                                        data-report-reason-input
                                        data-flag-name="minor_safety"
                                        type="radio"
                                        class="wt-radio"
                                        id="flag_minor_safety"
                                        name="flag_type_mnemonic"
                                        value="LISTING_MINOR_SAFETY">
                                <label for="flag_minor_safety">It's a threat to minor safety</label>
                            </div>
                            <div class="wt-radio wt-mb-xs-1">
                                <input
                                        data-report-reason-input
                                        data-flag-name="violence_or_self_harm"
                                        type="radio"
                                        class="wt-radio"
                                        id="flag_violence_or_self_harm"
                                        name="flag_type_mnemonic"
                                        value="OC_HATE_VIOLENT_HARMFUL">
                                <label for="flag_violence_or_self_harm">It promotes violence or self-harm</label>
                            </div>
                            <div class="wt-radio wt-mb-xs-1">
                                <input
                                        data-report-reason-input
                                        data-flag-name="dangerous_or_hazardous"
                                        type="radio"
                                        class="wt-radio"
                                        id="flag_dangerous_or_hazardous"
                                        name="flag_type_mnemonic"
                                        value="LISTING_PROHIBITED">
                                <label for="flag_dangerous_or_hazardous">It's dangerous or hazardous</label>
                            </div>
                            <div class="wt-radio wt-mb-xs-1">
                                <input
                                        data-report-reason-input
                                        data-flag-name="violates_law"
                                        type="radio"
                                        class="wt-radio"
                                        id="flag_violates_law"
                                        name="flag_type_mnemonic"
                                        value="CC_REPORTED_ILLEGAL_CONTENT">
                                <label for="flag_violates_law">It's violating a specific law or regulation</label>
                            </div>
                            <div class="wt-radio wt-mb-xs-1">
                                <input
                                        data-report-reason-input
                                        data-flag-name="violates_not_listed_policy"
                                        type="radio"
                                        class="wt-radio"
                                        id="flag_violates_not_listed_policy"
                                        name="flag_type_mnemonic"
                                        value="LISTING_PROHIBITED">
                                <label for="flag_violates_not_listed_policy">It violates a policy that's not listed here</label>
                            </div>
                        <div data-error="no-report-reason" id="no-report-reason" class="wt-validation__message wt-validation__message--is-hidden wt-sem-text-critical">Please choose a reason</div>
                    </fieldset>
                </div>
            </div>
        </div>
        <div class="report-item-step wt-display-none">
            <div data-report-comment class="wt-validation" tabindex="0">
                <label class="wt-screen-reader-only" for="report-item-reason">Include anything else we should know about this item</label>
                <textarea id="report-item-reason" data-report-comment-input name="reason" class="wt-textarea" placeholder="Include anything else we should know about this item"></textarea>
                <div data-error="no-report-comment" id="no-report-comment" class="wt-validation__message wt-validation__message--is-hidden wt-sem-text-critical wt-mt-xs-2">
                    <span class="wt-icon wt-sem-text-on-surface-dark wt-validation__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M11 6V14H13V6zM12 15.25A1.25 1.25 0 1 0 12 17.75 1.25 1.25 0 0 0 12 15.25"/></svg></span>&nbsp;Make sure to add more details.
                </div>
                <div data-error="comment-min-length-illegal-content" id="comment-min-length-illegal-content" class="wt-validation__message wt-validation__message--is-hidden wt-sem-text-critical wt-mt-xs-2">
                    <span class="wt-icon wt-sem-text-on-surface-dark wt-validation__icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M11 6V14H13V6zM12 15.25A1.25 1.25 0 1 0 12 17.75 1.25 1.25 0 0 0 12 15.25"/></svg></span>&nbsp;Add more details, including a law or regulation name (10 characters min).
                </div>
            </div>
        </div>
        <div data-report-bonafide class="wt-mt-xs-2 wt-mb-xs-2 wt-sem-text-secondary wt-display-none">
            By submitting this report, you confirm the information and claims in this form are accurate.
        </div>
        <div data-report-item-overlay-footer class="wt-overlay__footer wt-pt-xs-0 wt-display-none" id="overlay-footer">
            <input type="hidden" name="_nnc" value="3:1798149356:2082-mhjZQdiw2gdsKdEOi8em_1p:739bcf22a6fbf945cf756ee3c48a7d65c2b36fbef53ebacf123446961ec5d305" class="hidden csrf" />
            <input type="hidden"
                   name="target_id"
                   value="4570646531"/>
            <input type="hidden"
                   name="target_type"
                   value="listing"/>
            <input type='hidden'
                   name='send_report'
                   value='true'/>
            <input type='hidden'
                   name='ref'
                   value="sr_gallery-1-9"/>
            <input type='hidden'
                   name='platform'
                   value="web"/>
            <input type='hidden'
                   name='search_query'
                   value="shirt gifts"/>
            <div class="wt-overlay__footer__cancel">
                <button data-report-back-button type="button"
                        class="wt-btn wt-btn--transparent report-item-step wt-display-none">
                    Go back
                </button>
            </div>
            <div class="wt-overlay__footer__action">
                <button data-report-next-button type="button"
                        class="wt-btn wt-btn--primary report-item-step">
                    Next
                </button>
                <button data-report-submit-button type="submit"
                        class="wt-btn wt-btn--primary report-item-step wt-display-none">
                    Submit report
                </button>
            </div>
        </div>
    </form>
</div>
        </div>
    </div></div>
                            </div>
                        </div>

                        <div class="cart-col wt-order-xs-2 wt-mb-lg-5">
    <div id="listing-page-cart" data-listing-page-primary-content class="cart-container wt-display-flex-lg wt-flex-direction-column-md wt-flex-lg-3 wt-pl-md-4 wt-pr-md-4 wt-pl-lg-0 wt-pr-lg-5 wt-pl-xs-2 wt-pr-xs-2">
            <div class="lp-item-eyebrow wt-display-flex-xs wt-flex-gap-xs-2 wt-align-items-center wt-pal-grid-mb-xs-100">
                <div data-appears-component-name="Etsy-Modules-ListingPage-UrgencySignal-RecsRankingApiSpec" data-appears-event-data='{"module_placement":"lp_urgency_signals","datasets":["Common_Signal_CustomCandidatesSignalRankerV3"],"targets":[],"logging_class":"Etsy\\Modules\\ListingPage\\UrgencySignal\\RecsRankingApiSpec","page_listing_id":4570646531,"mmx_request_uuid_map":{"f161f095-29ca-486c-8530-e33560d015f0":[0,1]},"candidate_source_map":{"signals-ranker-v3-extractor":[0,1]},"second_pass_ranker_map":{"signals-ranker-v3":[0,1]},"client_provided_features":{"browser":{"acceptLanguage":"en-US","browser":"Edge","currency":"USD","localeRegion":"PE","operatingSystem":"Windows 11","platform":"desktop","platformEtsyApp":"web","platformMobileDevice":"unidentified","source":"directLanding"},"date_time":{"dayOfWeek":"4","hourOfDay":"21"},"user":{"locationLatitude":null,"locationLongitude":null,"locationZip":"unidentified","userPreferredLanguage":"en-US"}},"scores":[0.46453299999999997371702420423389412462711334228515625,0.46453299999999997371702420423389412462711334228515625],"datasets_map":{"Common_Signal_CustomCandidatesSignalRankerV3":[0,1]},"target_listing_id":4570646531,"candidates":["in_cart_only","lp_views_only"],"refTag":"lp_urgency_signals","signals":["in_cart_only","lp_views_only"],"rec_event_name":"recommendations_module"}' class='recs-appears-logger'>
<clg-signal variant="subtle" color="urgency" size="large"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-signal">
  <slot name="icon"></slot>
  <slot></slot>
</span>
</template>In 20+ carts</clg-signal>
</div>
            </div>
            <div class="wt-pal-grid-mb-xs-200">
                <h1 data-buy-box-listing-title="true"
    tabindex="0"
    title="Woodworker Gift T-Shirt, Carpenter DIY Sweatshirt, Comfort Colors® Apparel"
    class="wt-line-height-tight wt-break-word wt-text-heading-small truncated-listing-title"
>
    Woodworker Gift T-Shirt, Carpenter DIY Sweatshirt, Comfort Colors® Apparel
</h1>
            </div>
        <div data-selector="arrives-by-holiday-badge-region">
    
</div>
            <div class="wt-display-flex-xs wt-align-items-center wt-flex-wrap">
                <div data-appears-component-name="price">
<div class="wt-display-flex-xs
    wt-align-items-baseline
    
    wt-flex-wrap"
    data-selector="price-only"
    data-buy-box-region="price"
>
        <p class="wt-text-title-larger wt-mr-xs-1
                    wt-text-black
            "
        >
        <span class="wt-screen-reader-only">Price:</span>USD 18.00+
    </p>
        <p class="wt-text-caption
        ">
            <span class="wt-screen-reader-only">Original Price:</span>
            <span
                class="wt-text-strikethrough
                
                lp_toffers_v2_original_price wt-nudge-b-1"
            >
                USD 24.00+
            </span>
        </p>
    
    <div data-clg-id="WtSpinner" class="wt-spinner wt-spinner--01 wt-display-none" aria-live="assertive" data-buy-box-price-spinner="">
        <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle fill="transparent" cx="12" cy="12" r="10"/></svg></span>
        Loading
    </div>

</div>
</div>
                
                <div class="wt-ml-xs-1"></div>
            </div>
            <div class="wt-mb-xs-1
                wt-display-flex-xs
                ">
                                <div>
    <p class="wt-text-title-small wt-sem-text-monetary-value">
        25% off
    </p>
</div>
                                <span id="discount-and-countdown-separator" class="wt-sem-text-monetary-value wt-mr-xs-1 wt-ml-xs-1">•</span>
                    <div id="sale-ending-soon-countdown">
    <p class="wt-text-title-small wt-sem-text-monetary-value"
        >
        Limited time sale
    </p>
</div>
            </div>
        
        <div data-buy-box-region="vat_messaging">
        <div class="wt-sem-text-secondary wt-text-caption wt-pt-xs-1 wt-pb-xs-1">
            Local taxes included (where applicable)
        </div>
</div>
        
        
            <div class="wt-pal-grid-mt-xs-100 wt-pal-grid-mb-xs-300">
                <div data-appears-component-name="lp_existing_shop_header">
<div class="wt-display-inline-flex-xs wt-align-items-center wt-flex-wrap wt-flex-gap-xs-1 lp-shop-header">
    <div class="wt-display-inline-flex-xs wt-align-items-center">
        <span class="wt-text-title-small">
    <a href="https://www.etsy.com/shop/FoggySnailStudio?ref=shop-header-name&listing_id=4570646531&from_page=listing" class="wt-text-link-no-underline wt-sem-text-primary" data-seller-cred-anchor>
        FoggySnailStudio
    </a>
</span>
            &nbsp;<div class="wt-popover star-seller-badge-listing-page" data-wt-popover>
    <button data-wt-popover-trigger class="wt-popover__trigger" aria-label="" aria-describedby="star-seller-popover">
            <span class="wt-icon wt-icon--smaller-xs wt-icon--core wt-fill-star-seller-dark" alt="star_seller"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.283 1.547A1.06 1.06 0 0 1 12.756 1.55L15.194 3.923 18.535 4.077C19.085 4.103 19.525 4.547 19.545 5.1L19.68 8.67 21.988 11.322C22.338 11.724 22.338 12.324 21.986 12.725L19.667 15.369 19.517 18.937A1.06 1.06 0 0 1 18.503 19.954L15.162 20.092 12.716 22.453A1.06 1.06 0 0 1 11.243 22.45L8.806 20.077 5.466 19.924A1.06 1.06 0 0 1 4.456 18.902L4.32 15.335 2.012 12.682A1.065 1.065 0 0 1 2.014 11.28L4.334 8.636 4.48 5.066A1.06 1.06 0 0 1 5.494 4.048L8.836 3.908zM12.432 7.285A.47.47 0 0 0 11.568 7.285L11.373 7.737V7.738L10.474 9.825 9.384 9.925 7.722 10.08A.47.47 0 0 0 7.453 10.902L8.71 12.006 8.709 12.005 9.531 12.727 9.291 13.793 8.922 15.425A.47.47 0 0 0 9.623 15.933L12 14.52 14.378 15.933A.47.47 0 0 0 15.078 15.425L14.467 12.727 15.29 12.004V12.006L16.547 10.902A.47.47 0 0 0 16.279 10.08L14.614 9.925 13.526 9.825 12.627 7.738H12.626z"/></svg></span>
    </button>
    <div class="wt-p-xs-3" id="star-seller-popover" role="tooltip">
        <p class="wt-mb-xs-1 wt-text-title-01">
            Star Seller
        </p>
        <p class="wt-text-caption">
            Star Sellers have an outstanding track record for providing a great customer experience—they consistently earned 5-star reviews, shipped orders on time, and replied quickly to any messages they received.
        </p>
    </div>
</div>
    </div>
        <div>
        <clg-popover id="shop-rating-histogram-popover" trigger="hover-focus" distance="2" data-signal-popover-container><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><slot name="trigger" x-on:slotchange="TRIGGER_SLOT_CHANGED"></slot>
<clg-float arrow data-testid="float"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><div class="clg-float">
    <slot name="anchor" x-on:slotchange="ANCHOR_CHANGE"></slot>
    <span class="clg-float__hover-bridge"></span>
    <div
        class="clg-float__popup"
        data-testid="popup"
        popover="manual"
        role="presentation"
        hidden
    >
        <slot></slot>
        <div class="clg-float__arrow" placement="anchor"></div>
    </div>
</div>
</template>
    <div class="clg-popover__body" role="dialog" aria-labelledby="title" tabindex="-1">
        <div class="clg-popover__header">
            <slot name="title" id="title"></slot>
            <clg-icon-button class="clg-popover__dismiss-btn" size="small" variant="transparent" label="Close" x-on:click="CLOSE" data-testid="dismiss-btn"><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/>
<button class="clg-icon-button" data-button-root type="button"
    
    aria-label="Close" x-on:pointerup="RELEASE">
    <slot></slot>

</button>
</template>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="close" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path d="M17.836 3.768A1 1 0 0 1 19.286 3.73L20.27 4.714A1 1 0 0 1 20.232 6.164L13.742 12 20.232 17.836A1 1 0 0 1 20.27 19.286L19.287 20.27A1 1 0 0 1 17.836 20.232L12 13.742 6.165 20.232A1 1 0 0 1 4.713 20.27L3.73 19.287A1 1 0 0 1 3.768 17.836L10.258 12 3.767 6.165A1 1 0 0 1 3.73 4.714L4.713 3.73A1 1 0 0 1 6.165 3.768L12 10.258z"/></svg>
            </clg-icon-button>
        </div>
        <slot></slot>
    </div>
</clg-float>
</template>
            <a slot="trigger" href="#reviews" data-review-stars-anchor data-click-source="review_stars" aria-label="4.9 out of 5 stars. See reviews." aria-describedby="shop-rating-histogram-content">
                <span class="wt-display-inline-block wt-mr-xs-1" data-stars-svg-container>
    <input type="hidden" name="initial-rating" value="4.93" />
    <input type="hidden" name="rating" value="4.93" />
    <span class="wt-screen-reader-only">5 out of 5 stars</span>

    <span><span class="wt-icon wt-nudge-b-1 wt-icon--smallest" data-rating="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smallest" data-rating="1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smallest" data-rating="2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smallest" data-rating="3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smallest" data-rating="4"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span></span>
</span>
            </a>
            <div id="shop-rating-histogram-content">
                <div class="wt-display-flex-xs wt-align-items-center wt-flex-grid-gap-xs-150">
    <span aria-hidden="true"><span class="wt-display-inline-block wt-mr-xs-1" data-stars-svg-container>
    <input type="hidden" name="initial-rating" value="4.93" />
    <input type="hidden" name="rating" value="4.93" />
    <span class="wt-screen-reader-only">5 out of 5 stars</span>

    <span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller" data-rating="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller" data-rating="1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller" data-rating="2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller" data-rating="3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller" data-rating="4"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span></span>
</span></span>
    <p class="wt-text-title">4.9 out of 5</p>
</div>
<p class="wt-text-body-small wt-sem-text-secondary wt-pal-grid-mt-xs-050">174 ratings</p>
<div data-reviews-histogram class="reviews__histogram wt-pal-grid-mt-xs-200">
        <div class="reviews__histogram-row" data-rating-value="5">
            <div class="reviews__histogram-rating wt-text-body-small">
                5 stars
            </div>
            <div class="reviews__histogram-bar-container" aria-hidden="true">
                <div class="reviews__histogram-bar-wrapper">
                    <div class="reviews__histogram-bar">
                        <div class="reviews__histogram-bar-fill wt-sem-bg-surface-contrast-strong" style="width: 95.4%;"></div>
                    </div>
                </div>
            </div>
            <div class="reviews__histogram-percentage wt-sem-text-secondary wt-text-body-small">
                95%
            </div>
        </div>
        <div class="reviews__histogram-row" data-rating-value="4">
            <div class="reviews__histogram-rating wt-text-body-small">
                4 stars
            </div>
            <div class="reviews__histogram-bar-container" aria-hidden="true">
                <div class="reviews__histogram-bar-wrapper">
                    <div class="reviews__histogram-bar">
                        <div class="reviews__histogram-bar-fill wt-sem-bg-surface-contrast-strong" style="width: 3.45%;"></div>
                    </div>
                </div>
            </div>
            <div class="reviews__histogram-percentage wt-sem-text-secondary wt-text-body-small">
                3%
            </div>
        </div>
        <div class="reviews__histogram-row" data-rating-value="3">
            <div class="reviews__histogram-rating wt-text-body-small">
                3 stars
            </div>
            <div class="reviews__histogram-bar-container" aria-hidden="true">
                <div class="reviews__histogram-bar-wrapper">
                    <div class="reviews__histogram-bar">
                        <div class="reviews__histogram-bar-fill wt-sem-bg-surface-contrast-strong" style="width: 0.57%;"></div>
                    </div>
                </div>
            </div>
            <div class="reviews__histogram-percentage wt-sem-text-secondary wt-text-body-small">
                1%
            </div>
        </div>
        <div class="reviews__histogram-row" data-rating-value="2">
            <div class="reviews__histogram-rating wt-text-body-small">
                2 stars
            </div>
            <div class="reviews__histogram-bar-container" aria-hidden="true">
                <div class="reviews__histogram-bar-wrapper">
                    <div class="reviews__histogram-bar">
                        <div class="reviews__histogram-bar-fill wt-sem-bg-surface-contrast-strong" style="width: 0%;"></div>
                    </div>
                </div>
            </div>
            <div class="reviews__histogram-percentage wt-sem-text-secondary wt-text-body-small">
                0%
            </div>
        </div>
        <div class="reviews__histogram-row" data-rating-value="1">
            <div class="reviews__histogram-rating wt-text-body-small">
                1 star
            </div>
            <div class="reviews__histogram-bar-container" aria-hidden="true">
                <div class="reviews__histogram-bar-wrapper">
                    <div class="reviews__histogram-bar">
                        <div class="reviews__histogram-bar-fill wt-sem-bg-surface-contrast-strong" style="width: 0.57%;"></div>
                    </div>
                </div>
            </div>
            <div class="reviews__histogram-percentage wt-sem-text-secondary wt-text-body-small">
                1%
            </div>
        </div>
</div>
            </div>
        </clg-popover>
</div>
    
</div>
</div>
            </div>
        <div class="wt-mb-xs-6 wt-mb-lg-0">
            <div data-buy-box class="buy-box--desktop">
    <div class="wt-mb-xs-3">
        <div
	class="wt-mb-xs-3"
	data-selector="fulfillment-differentiators-region"
	data-buy-box-region="fulfillment_differentiators"
>
	<div
		class="wt-display-flex-xs wt-flex-direction-column-xs wt-flex-gap-xs-1"
		data-selector="fulfillment-differentiators-content"
		
	>
		
		
		
		
		
		<div data-fulfillment-differentiator="returns_and_exchanges"><p class="wt-text-body-small">Returns & exchanges <clg-text-link data-selector="returns-accordion-trigger"><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/>
<button class="clg-text-link" x-on:click="CLICK" type="button" >
    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>

</button>
</template><strong>accepted</strong></clg-text-link></p></div>
		
		
		
	</div>
</div>
        
        
        <div data-appears-component-name="variations">
<div data-selector="listing-page-variations">
    <div
    class="wt-validation wt-pal-grid-mb-xs-100"
    data-selector="listing-page-variation"
    data-variation-number="0"
>
    <div class="wt-display-flex-xs wt-justify-content-space-between wt-align-items-baseline">
        <clg-select
    orientation="horizontal"
    label="Size"
    id="variation-selector-0"
    
    data-variation-number="0"
    
    
    value=""
    ssr-value="Select an option"
    data-error-text="Please select an option"
><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><div class="clg-select">

    <div class="clg-text-field__before">
    <label for="input" :for="_inputId" class="clg-text-field__label">
        <clg-label-text    :disabled :size :visually-hidden="hideLabel"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-label-text"><slot></slot></span>
</template><slot name="label" x-text="label">Size</slot><span class="clg-form-label-decorator" aria-hidden="true" data-optional-text=" (optional)"></span><span class="clg-screen-reader-only clg-form-label-decorator__sr-required">Required</span><span class="clg-screen-reader-only clg-form-label-decorator__sr-optional"> (optional)</span>
</clg-label-text>
    </label>
    <div id="helper-text" class="clg-form-field__helper-text">
    <slot x-on:slotchange="HELPER_TEXT_SLOT_CHANGE" name="helper-text" x-text="helperText"></slot>
</div></div>

    <div id="visual-box" class="clg-select__visual-box">
        <label for="input" :for="_inputId" class="clg-select__inline-label"><clg-label-text   :size :disabled x-text="label"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-label-text"><slot></slot></span>
</template>Size</clg-label-text></label>

        <select class="clg-select__control" id="input" :id="_inputId" aria-describedby="  "  :disabled  :required  :aria-invalid="invalid"  :name  :autocomplete   :autocomplete  :autofocus x-on:input="INPUT" x-on:change="CHANGE">
            <option disabled selected>Select an option</option>
        </select>

        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="directdown" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path d="M16.116 9.414A.884.884 0 0 1 16.741 10.923L12.663 15A.937.937 0 0 1 11.337 15.001L7.26 10.923A.884.884 0 0 1 7.884 9.413z"/></svg>
	</div>

    <div class="clg-text-field__after">
    <div id="caption" class="clg-form-field__caption">
    <slot name="caption" x-text="caption" x-on:slotchange="CAPTION_SLOT_CHANGE">
        
    </slot>
</div>
    <p class="clg-form-field__error" hidden x-show="invalid">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="yield" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.136 3.123A1 1 0 0 1 12.868 3.123L22.134 19.127A1.001 1.001 0 0 1 21.267 20.629H2.737C1.967 20.629 1.485 19.793 1.871 19.126zM10.806 18H13.234V15.686H10.806zM10.891 10.886 11.463 14.872H12.579L13.163 10.886V8.001H10.89z"/></svg>
    <span id="error-message" x-text="validationMessage"></span>
</p>

    <div class="clg-text-field__character-count" id="character-count">
        <span aria-hidden="true" id="character-count-visible"></span>
        <p class="clg-screen-reader-only" id="character-count-screen-reader"></p>
    </div>
</div>

    <slot hidden></slot>
</div>
</template>
    <clg-select-option
    value=""
    
    selected 
    
    
>
    Select an option
</clg-select-option><clg-select-option
    value="7036285311"
    
    
    
    
>
    Comfort Colors - S (USD 18.00 - USD 24.75)
</clg-select-option><clg-select-option
    value="7086448580"
    
    
    
    
>
    Comfort Colors - M (USD 24.75)
</clg-select-option><clg-select-option
    value="7036285309"
    
    
    
    
>
    Comfort Colors - L (USD 24.75)
</clg-select-option><clg-select-option
    value="7036285307"
    
    
    
    
>
    Comfort Colors - XL (USD 25.50)
</clg-select-option><clg-select-option
    value="7086448578"
    
    
    
    
>
    Comfort Colors - 2XL (USD 26.25)
</clg-select-option><clg-select-option
    value="7086448576"
    
    
    
    
>
    Comfort Colors - 3XL (USD 27.75)
</clg-select-option><clg-select-option
    value="7086448574"
    
    
    
    
>
    Sweatshirt - S (USD 30.75)
</clg-select-option><clg-select-option
    value="7036285305"
    
    
    
    
>
    Sweatshirt - M (USD 30.75)
</clg-select-option><clg-select-option
    value="7086448572"
    
    
    
    
>
    Sweatshirt - L (USD 30.75)
</clg-select-option><clg-select-option
    value="7036285303"
    
    
    
    
>
    Sweatshirt - XL (USD 30.75)
</clg-select-option><clg-select-option
    value="7036285301"
    
    
    
    
>
    Sweatshirt - 2XL (USD 33.00)
</clg-select-option><clg-select-option
    value="7086448570"
    
    
    
    
>
    Sweatshirt - 3XL (USD 33.75)
</clg-select-option>
</clg-select>
        
    </div>
</div><div
    class="wt-validation wt-pal-grid-mb-xs-100"
    data-selector="listing-page-variation"
    data-variation-number="1"
>
    <div class="wt-display-flex-xs wt-justify-content-space-between wt-align-items-baseline">
        <clg-select
    orientation="horizontal"
    label="Color"
    id="variation-selector-1"
    
    data-variation-number="1"
    
    
    value=""
    ssr-value="Select an option"
    data-error-text="Please select an option"
><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><div class="clg-select">

    <div class="clg-text-field__before">
    <label for="input" :for="_inputId" class="clg-text-field__label">
        <clg-label-text    :disabled :size :visually-hidden="hideLabel"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-label-text"><slot></slot></span>
</template><slot name="label" x-text="label">Color</slot><span class="clg-form-label-decorator" aria-hidden="true" data-optional-text=" (optional)"></span><span class="clg-screen-reader-only clg-form-label-decorator__sr-required">Required</span><span class="clg-screen-reader-only clg-form-label-decorator__sr-optional"> (optional)</span>
</clg-label-text>
    </label>
    <div id="helper-text" class="clg-form-field__helper-text">
    <slot x-on:slotchange="HELPER_TEXT_SLOT_CHANGE" name="helper-text" x-text="helperText"></slot>
</div></div>

    <div id="visual-box" class="clg-select__visual-box">
        <label for="input" :for="_inputId" class="clg-select__inline-label"><clg-label-text   :size :disabled x-text="label"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-label-text"><slot></slot></span>
</template>Color</clg-label-text></label>

        <select class="clg-select__control" id="input" :id="_inputId" aria-describedby="  "  :disabled  :required  :aria-invalid="invalid"  :name  :autocomplete   :autocomplete  :autofocus x-on:input="INPUT" x-on:change="CHANGE">
            <option disabled selected>Select an option</option>
        </select>

        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="directdown" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path d="M16.116 9.414A.884.884 0 0 1 16.741 10.923L12.663 15A.937.937 0 0 1 11.337 15.001L7.26 10.923A.884.884 0 0 1 7.884 9.413z"/></svg>
	</div>

    <div class="clg-text-field__after">
    <div id="caption" class="clg-form-field__caption">
    <slot name="caption" x-text="caption" x-on:slotchange="CAPTION_SLOT_CHANGE">
        
    </slot>
</div>
    <p class="clg-form-field__error" hidden x-show="invalid">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="yield" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.136 3.123A1 1 0 0 1 12.868 3.123L22.134 19.127A1.001 1.001 0 0 1 21.267 20.629H2.737C1.967 20.629 1.485 19.793 1.871 19.126zM10.806 18H13.234V15.686H10.806zM10.891 10.886 11.463 14.872H12.579L13.163 10.886V8.001H10.89z"/></svg>
    <span id="error-message" x-text="validationMessage"></span>
</p>

    <div class="clg-text-field__character-count" id="character-count">
        <span aria-hidden="true" id="character-count-visible"></span>
        <p class="clg-screen-reader-only" id="character-count-screen-reader"></p>
    </div>
</div>

    <slot hidden></slot>
</div>
</template>
    <clg-select-option
    value=""
    
    selected 
    
    
>
    Select an option
</clg-select-option><clg-select-option
    value="7036285299"
    
    
    
    
>
    Comfort Colors - Blossom (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7036285297"
    
    
    
    
>
    Comfort Colors - Bay (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7036285295"
    
    
    
    
>
    Comfort Colors - Ivory (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7086448568"
    
    
    
    
>
    Comfort Colors - Blue Jean (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7036285293"
    
    
    
    
>
    Comfort Colors - Black (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7036285291"
    
    
    
    
>
    Comfort Colors - Berry (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7036285289"
    
    
    
    
>
    Comfort Colors - Crimson (USD 18.00 - USD 27.75)
</clg-select-option><clg-select-option
    value="7086448566"
    
    
    
    
>
    Comfort Colors - Pepper (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7036285287"
    
    
    
    
>
    Comfort Colors - Moss (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7086448564"
    
    
    
    
>
    Comfort Colors - Yam (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7036285285"
    
    
    
    
>
    Comfort Colors - Violet (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7036285283"
    
    
    
    
>
    Comfort Colors - Espresso (USD 24.75 - USD 27.75)
</clg-select-option><clg-select-option
    value="7086448562"
    
    
    
    
>
    Sweatshirt - White (USD 30.75 - USD 33.75)
</clg-select-option><clg-select-option
    value="7036285281"
    
    
    
    
>
    Sweatshirt - Sand (USD 30.75 - USD 33.75)
</clg-select-option><clg-select-option
    value="7086448560"
    
    
    
    
>
    Sweatshirt - Sport Grey (USD 30.75 - USD 33.75)
</clg-select-option><clg-select-option
    value="7036285279"
    
    
    
    
>
    Sweatshirt - Light Pink (USD 30.75 - USD 33.75)
</clg-select-option><clg-select-option
    value="7036285277"
    
    
    
    
>
    Sweatshirt - Military Green (USD 30.75 - USD 33.75)
</clg-select-option><clg-select-option
    value="7086448558"
    
    
    
    
>
    Sweatshirt - Navy (USD 30.75 - USD 33.75)
</clg-select-option><clg-select-option
    value="7036285275"
    
    
    
    
>
    Sweatshirt - Black (USD 30.75 - USD 33.75)
</clg-select-option><clg-select-option
    value="7086448554"
    
    
    
    
>
    Sweatshirt - Dark Chocolate (USD 30.75 - USD 33.75)
</clg-select-option>
</clg-select>
        
    </div>
</div>
</div>
</div>
        
        <div data-appears-component-name="quantity" data-appears-event-data='{"type":"reader","max_quantity":999}'>
<div data-selector="listing-page-quantity">
    <clg-select
        orientation="horizontal"
        label="Quantity"
        id="listing-page-quantity-select"
        value="1"
        ssr-value="1"
    ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><div class="clg-select">

    <div class="clg-text-field__before">
    <label for="input" :for="_inputId" class="clg-text-field__label">
        <clg-label-text    :disabled :size :visually-hidden="hideLabel"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-label-text"><slot></slot></span>
</template><slot name="label" x-text="label">Quantity</slot><span class="clg-form-label-decorator" aria-hidden="true" data-optional-text=" (optional)"></span><span class="clg-screen-reader-only clg-form-label-decorator__sr-required">Required</span><span class="clg-screen-reader-only clg-form-label-decorator__sr-optional"> (optional)</span>
</clg-label-text>
    </label>
    <div id="helper-text" class="clg-form-field__helper-text">
    <slot x-on:slotchange="HELPER_TEXT_SLOT_CHANGE" name="helper-text" x-text="helperText"></slot>
</div></div>

    <div id="visual-box" class="clg-select__visual-box">
        <label for="input" :for="_inputId" class="clg-select__inline-label"><clg-label-text   :size :disabled x-text="label"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-label-text"><slot></slot></span>
</template>Quantity</clg-label-text></label>

        <select class="clg-select__control" id="input" :id="_inputId" aria-describedby="  "  :disabled  :required  :aria-invalid="invalid"  :name  :autocomplete   :autocomplete  :autofocus x-on:input="INPUT" x-on:change="CHANGE">
            <option disabled selected>1</option>
        </select>

        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="directdown" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path d="M16.116 9.414A.884.884 0 0 1 16.741 10.923L12.663 15A.937.937 0 0 1 11.337 15.001L7.26 10.923A.884.884 0 0 1 7.884 9.413z"/></svg>
	</div>

    <div class="clg-text-field__after">
    <div id="caption" class="clg-form-field__caption">
    <slot name="caption" x-text="caption" x-on:slotchange="CAPTION_SLOT_CHANGE">
        
    </slot>
</div>
    <p class="clg-form-field__error" hidden x-show="invalid">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="yield" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.136 3.123A1 1 0 0 1 12.868 3.123L22.134 19.127A1.001 1.001 0 0 1 21.267 20.629H2.737C1.967 20.629 1.485 19.793 1.871 19.126zM10.806 18H13.234V15.686H10.806zM10.891 10.886 11.463 14.872H12.579L13.163 10.886V8.001H10.89z"/></svg>
    <span id="error-message" x-text="validationMessage"></span>
</p>

    <div class="clg-text-field__character-count" id="character-count">
        <span aria-hidden="true" id="character-count-visible"></span>
        <p class="clg-screen-reader-only" id="character-count-screen-reader"></p>
    </div>
</div>

    <slot hidden></slot>
</div>
</template>
            <clg-select-option value="1">1</clg-select-option>
            <clg-select-option value="2">2</clg-select-option>
            <clg-select-option value="3">3</clg-select-option>
            <clg-select-option value="4">4</clg-select-option>
            <clg-select-option value="5">5</clg-select-option>
            <clg-select-option value="6">6</clg-select-option>
            <clg-select-option value="7">7</clg-select-option>
            <clg-select-option value="8">8</clg-select-option>
            <clg-select-option value="9">9</clg-select-option>
            <clg-select-option value="10">10</clg-select-option>
            <clg-select-option value="11">11</clg-select-option>
            <clg-select-option value="12">12</clg-select-option>
            <clg-select-option value="13">13</clg-select-option>
            <clg-select-option value="14">14</clg-select-option>
            <clg-select-option value="15">15</clg-select-option>
            <clg-select-option value="16">16</clg-select-option>
            <clg-select-option value="17">17</clg-select-option>
            <clg-select-option value="18">18</clg-select-option>
            <clg-select-option value="19">19</clg-select-option>
            <clg-select-option value="20">20</clg-select-option>
            <clg-select-option value="21">21</clg-select-option>
            <clg-select-option value="22">22</clg-select-option>
            <clg-select-option value="23">23</clg-select-option>
            <clg-select-option value="24">24</clg-select-option>
            <clg-select-option value="25">25</clg-select-option>
            <clg-select-option value="26">26</clg-select-option>
            <clg-select-option value="27">27</clg-select-option>
            <clg-select-option value="28">28</clg-select-option>
            <clg-select-option value="29">29</clg-select-option>
            <clg-select-option value="30">30</clg-select-option>
            <clg-select-option value="31">31</clg-select-option>
            <clg-select-option value="32">32</clg-select-option>
            <clg-select-option value="33">33</clg-select-option>
            <clg-select-option value="34">34</clg-select-option>
            <clg-select-option value="35">35</clg-select-option>
            <clg-select-option value="36">36</clg-select-option>
            <clg-select-option value="37">37</clg-select-option>
            <clg-select-option value="38">38</clg-select-option>
            <clg-select-option value="39">39</clg-select-option>
            <clg-select-option value="40">40</clg-select-option>
            <clg-select-option value="41">41</clg-select-option>
            <clg-select-option value="42">42</clg-select-option>
            <clg-select-option value="43">43</clg-select-option>
            <clg-select-option value="44">44</clg-select-option>
            <clg-select-option value="45">45</clg-select-option>
            <clg-select-option value="46">46</clg-select-option>
            <clg-select-option value="47">47</clg-select-option>
            <clg-select-option value="48">48</clg-select-option>
            <clg-select-option value="49">49</clg-select-option>
            <clg-select-option value="50">50</clg-select-option>
            <clg-select-option value="51">51</clg-select-option>
            <clg-select-option value="52">52</clg-select-option>
            <clg-select-option value="53">53</clg-select-option>
            <clg-select-option value="54">54</clg-select-option>
            <clg-select-option value="55">55</clg-select-option>
            <clg-select-option value="56">56</clg-select-option>
            <clg-select-option value="57">57</clg-select-option>
            <clg-select-option value="58">58</clg-select-option>
            <clg-select-option value="59">59</clg-select-option>
            <clg-select-option value="60">60</clg-select-option>
            <clg-select-option value="61">61</clg-select-option>
            <clg-select-option value="62">62</clg-select-option>
            <clg-select-option value="63">63</clg-select-option>
            <clg-select-option value="64">64</clg-select-option>
            <clg-select-option value="65">65</clg-select-option>
            <clg-select-option value="66">66</clg-select-option>
            <clg-select-option value="67">67</clg-select-option>
            <clg-select-option value="68">68</clg-select-option>
            <clg-select-option value="69">69</clg-select-option>
            <clg-select-option value="70">70</clg-select-option>
            <clg-select-option value="71">71</clg-select-option>
            <clg-select-option value="72">72</clg-select-option>
            <clg-select-option value="73">73</clg-select-option>
            <clg-select-option value="74">74</clg-select-option>
            <clg-select-option value="75">75</clg-select-option>
            <clg-select-option value="76">76</clg-select-option>
            <clg-select-option value="77">77</clg-select-option>
            <clg-select-option value="78">78</clg-select-option>
            <clg-select-option value="79">79</clg-select-option>
            <clg-select-option value="80">80</clg-select-option>
            <clg-select-option value="81">81</clg-select-option>
            <clg-select-option value="82">82</clg-select-option>
            <clg-select-option value="83">83</clg-select-option>
            <clg-select-option value="84">84</clg-select-option>
            <clg-select-option value="85">85</clg-select-option>
            <clg-select-option value="86">86</clg-select-option>
            <clg-select-option value="87">87</clg-select-option>
            <clg-select-option value="88">88</clg-select-option>
            <clg-select-option value="89">89</clg-select-option>
            <clg-select-option value="90">90</clg-select-option>
            <clg-select-option value="91">91</clg-select-option>
            <clg-select-option value="92">92</clg-select-option>
            <clg-select-option value="93">93</clg-select-option>
            <clg-select-option value="94">94</clg-select-option>
            <clg-select-option value="95">95</clg-select-option>
            <clg-select-option value="96">96</clg-select-option>
            <clg-select-option value="97">97</clg-select-option>
            <clg-select-option value="98">98</clg-select-option>
            <clg-select-option value="99">99</clg-select-option>
            <clg-select-option value="100">100</clg-select-option>
            <clg-select-option value="101">101</clg-select-option>
            <clg-select-option value="102">102</clg-select-option>
            <clg-select-option value="103">103</clg-select-option>
            <clg-select-option value="104">104</clg-select-option>
            <clg-select-option value="105">105</clg-select-option>
            <clg-select-option value="106">106</clg-select-option>
            <clg-select-option value="107">107</clg-select-option>
            <clg-select-option value="108">108</clg-select-option>
            <clg-select-option value="109">109</clg-select-option>
            <clg-select-option value="110">110</clg-select-option>
            <clg-select-option value="111">111</clg-select-option>
            <clg-select-option value="112">112</clg-select-option>
            <clg-select-option value="113">113</clg-select-option>
            <clg-select-option value="114">114</clg-select-option>
            <clg-select-option value="115">115</clg-select-option>
            <clg-select-option value="116">116</clg-select-option>
            <clg-select-option value="117">117</clg-select-option>
            <clg-select-option value="118">118</clg-select-option>
            <clg-select-option value="119">119</clg-select-option>
            <clg-select-option value="120">120</clg-select-option>
            <clg-select-option value="121">121</clg-select-option>
            <clg-select-option value="122">122</clg-select-option>
            <clg-select-option value="123">123</clg-select-option>
            <clg-select-option value="124">124</clg-select-option>
            <clg-select-option value="125">125</clg-select-option>
            <clg-select-option value="126">126</clg-select-option>
            <clg-select-option value="127">127</clg-select-option>
            <clg-select-option value="128">128</clg-select-option>
            <clg-select-option value="129">129</clg-select-option>
            <clg-select-option value="130">130</clg-select-option>
            <clg-select-option value="131">131</clg-select-option>
            <clg-select-option value="132">132</clg-select-option>
            <clg-select-option value="133">133</clg-select-option>
            <clg-select-option value="134">134</clg-select-option>
            <clg-select-option value="135">135</clg-select-option>
            <clg-select-option value="136">136</clg-select-option>
            <clg-select-option value="137">137</clg-select-option>
            <clg-select-option value="138">138</clg-select-option>
            <clg-select-option value="139">139</clg-select-option>
            <clg-select-option value="140">140</clg-select-option>
            <clg-select-option value="141">141</clg-select-option>
            <clg-select-option value="142">142</clg-select-option>
            <clg-select-option value="143">143</clg-select-option>
            <clg-select-option value="144">144</clg-select-option>
            <clg-select-option value="145">145</clg-select-option>
            <clg-select-option value="146">146</clg-select-option>
            <clg-select-option value="147">147</clg-select-option>
            <clg-select-option value="148">148</clg-select-option>
            <clg-select-option value="149">149</clg-select-option>
            <clg-select-option value="150">150</clg-select-option>
            <clg-select-option value="151">151</clg-select-option>
            <clg-select-option value="152">152</clg-select-option>
            <clg-select-option value="153">153</clg-select-option>
            <clg-select-option value="154">154</clg-select-option>
            <clg-select-option value="155">155</clg-select-option>
            <clg-select-option value="156">156</clg-select-option>
            <clg-select-option value="157">157</clg-select-option>
            <clg-select-option value="158">158</clg-select-option>
            <clg-select-option value="159">159</clg-select-option>
            <clg-select-option value="160">160</clg-select-option>
            <clg-select-option value="161">161</clg-select-option>
            <clg-select-option value="162">162</clg-select-option>
            <clg-select-option value="163">163</clg-select-option>
            <clg-select-option value="164">164</clg-select-option>
            <clg-select-option value="165">165</clg-select-option>
            <clg-select-option value="166">166</clg-select-option>
            <clg-select-option value="167">167</clg-select-option>
            <clg-select-option value="168">168</clg-select-option>
            <clg-select-option value="169">169</clg-select-option>
            <clg-select-option value="170">170</clg-select-option>
            <clg-select-option value="171">171</clg-select-option>
            <clg-select-option value="172">172</clg-select-option>
            <clg-select-option value="173">173</clg-select-option>
            <clg-select-option value="174">174</clg-select-option>
            <clg-select-option value="175">175</clg-select-option>
            <clg-select-option value="176">176</clg-select-option>
            <clg-select-option value="177">177</clg-select-option>
            <clg-select-option value="178">178</clg-select-option>
            <clg-select-option value="179">179</clg-select-option>
            <clg-select-option value="180">180</clg-select-option>
            <clg-select-option value="181">181</clg-select-option>
            <clg-select-option value="182">182</clg-select-option>
            <clg-select-option value="183">183</clg-select-option>
            <clg-select-option value="184">184</clg-select-option>
            <clg-select-option value="185">185</clg-select-option>
            <clg-select-option value="186">186</clg-select-option>
            <clg-select-option value="187">187</clg-select-option>
            <clg-select-option value="188">188</clg-select-option>
            <clg-select-option value="189">189</clg-select-option>
            <clg-select-option value="190">190</clg-select-option>
            <clg-select-option value="191">191</clg-select-option>
            <clg-select-option value="192">192</clg-select-option>
            <clg-select-option value="193">193</clg-select-option>
            <clg-select-option value="194">194</clg-select-option>
            <clg-select-option value="195">195</clg-select-option>
            <clg-select-option value="196">196</clg-select-option>
            <clg-select-option value="197">197</clg-select-option>
            <clg-select-option value="198">198</clg-select-option>
            <clg-select-option value="199">199</clg-select-option>
            <clg-select-option value="200">200</clg-select-option>
            <clg-select-option value="201">201</clg-select-option>
            <clg-select-option value="202">202</clg-select-option>
            <clg-select-option value="203">203</clg-select-option>
            <clg-select-option value="204">204</clg-select-option>
            <clg-select-option value="205">205</clg-select-option>
            <clg-select-option value="206">206</clg-select-option>
            <clg-select-option value="207">207</clg-select-option>
            <clg-select-option value="208">208</clg-select-option>
            <clg-select-option value="209">209</clg-select-option>
            <clg-select-option value="210">210</clg-select-option>
            <clg-select-option value="211">211</clg-select-option>
            <clg-select-option value="212">212</clg-select-option>
            <clg-select-option value="213">213</clg-select-option>
            <clg-select-option value="214">214</clg-select-option>
            <clg-select-option value="215">215</clg-select-option>
            <clg-select-option value="216">216</clg-select-option>
            <clg-select-option value="217">217</clg-select-option>
            <clg-select-option value="218">218</clg-select-option>
            <clg-select-option value="219">219</clg-select-option>
            <clg-select-option value="220">220</clg-select-option>
            <clg-select-option value="221">221</clg-select-option>
            <clg-select-option value="222">222</clg-select-option>
            <clg-select-option value="223">223</clg-select-option>
            <clg-select-option value="224">224</clg-select-option>
            <clg-select-option value="225">225</clg-select-option>
            <clg-select-option value="226">226</clg-select-option>
            <clg-select-option value="227">227</clg-select-option>
            <clg-select-option value="228">228</clg-select-option>
            <clg-select-option value="229">229</clg-select-option>
            <clg-select-option value="230">230</clg-select-option>
            <clg-select-option value="231">231</clg-select-option>
            <clg-select-option value="232">232</clg-select-option>
            <clg-select-option value="233">233</clg-select-option>
            <clg-select-option value="234">234</clg-select-option>
            <clg-select-option value="235">235</clg-select-option>
            <clg-select-option value="236">236</clg-select-option>
            <clg-select-option value="237">237</clg-select-option>
            <clg-select-option value="238">238</clg-select-option>
            <clg-select-option value="239">239</clg-select-option>
            <clg-select-option value="240">240</clg-select-option>
            <clg-select-option value="241">241</clg-select-option>
            <clg-select-option value="242">242</clg-select-option>
            <clg-select-option value="243">243</clg-select-option>
            <clg-select-option value="244">244</clg-select-option>
            <clg-select-option value="245">245</clg-select-option>
            <clg-select-option value="246">246</clg-select-option>
            <clg-select-option value="247">247</clg-select-option>
            <clg-select-option value="248">248</clg-select-option>
            <clg-select-option value="249">249</clg-select-option>
            <clg-select-option value="250">250</clg-select-option>
            <clg-select-option value="251">251</clg-select-option>
            <clg-select-option value="252">252</clg-select-option>
            <clg-select-option value="253">253</clg-select-option>
            <clg-select-option value="254">254</clg-select-option>
            <clg-select-option value="255">255</clg-select-option>
            <clg-select-option value="256">256</clg-select-option>
            <clg-select-option value="257">257</clg-select-option>
            <clg-select-option value="258">258</clg-select-option>
            <clg-select-option value="259">259</clg-select-option>
            <clg-select-option value="260">260</clg-select-option>
            <clg-select-option value="261">261</clg-select-option>
            <clg-select-option value="262">262</clg-select-option>
            <clg-select-option value="263">263</clg-select-option>
            <clg-select-option value="264">264</clg-select-option>
            <clg-select-option value="265">265</clg-select-option>
            <clg-select-option value="266">266</clg-select-option>
            <clg-select-option value="267">267</clg-select-option>
            <clg-select-option value="268">268</clg-select-option>
            <clg-select-option value="269">269</clg-select-option>
            <clg-select-option value="270">270</clg-select-option>
            <clg-select-option value="271">271</clg-select-option>
            <clg-select-option value="272">272</clg-select-option>
            <clg-select-option value="273">273</clg-select-option>
            <clg-select-option value="274">274</clg-select-option>
            <clg-select-option value="275">275</clg-select-option>
            <clg-select-option value="276">276</clg-select-option>
            <clg-select-option value="277">277</clg-select-option>
            <clg-select-option value="278">278</clg-select-option>
            <clg-select-option value="279">279</clg-select-option>
            <clg-select-option value="280">280</clg-select-option>
            <clg-select-option value="281">281</clg-select-option>
            <clg-select-option value="282">282</clg-select-option>
            <clg-select-option value="283">283</clg-select-option>
            <clg-select-option value="284">284</clg-select-option>
            <clg-select-option value="285">285</clg-select-option>
            <clg-select-option value="286">286</clg-select-option>
            <clg-select-option value="287">287</clg-select-option>
            <clg-select-option value="288">288</clg-select-option>
            <clg-select-option value="289">289</clg-select-option>
            <clg-select-option value="290">290</clg-select-option>
            <clg-select-option value="291">291</clg-select-option>
            <clg-select-option value="292">292</clg-select-option>
            <clg-select-option value="293">293</clg-select-option>
            <clg-select-option value="294">294</clg-select-option>
            <clg-select-option value="295">295</clg-select-option>
            <clg-select-option value="296">296</clg-select-option>
            <clg-select-option value="297">297</clg-select-option>
            <clg-select-option value="298">298</clg-select-option>
            <clg-select-option value="299">299</clg-select-option>
            <clg-select-option value="300">300</clg-select-option>
            <clg-select-option value="301">301</clg-select-option>
            <clg-select-option value="302">302</clg-select-option>
            <clg-select-option value="303">303</clg-select-option>
            <clg-select-option value="304">304</clg-select-option>
            <clg-select-option value="305">305</clg-select-option>
            <clg-select-option value="306">306</clg-select-option>
            <clg-select-option value="307">307</clg-select-option>
            <clg-select-option value="308">308</clg-select-option>
            <clg-select-option value="309">309</clg-select-option>
            <clg-select-option value="310">310</clg-select-option>
            <clg-select-option value="311">311</clg-select-option>
            <clg-select-option value="312">312</clg-select-option>
            <clg-select-option value="313">313</clg-select-option>
            <clg-select-option value="314">314</clg-select-option>
            <clg-select-option value="315">315</clg-select-option>
            <clg-select-option value="316">316</clg-select-option>
            <clg-select-option value="317">317</clg-select-option>
            <clg-select-option value="318">318</clg-select-option>
            <clg-select-option value="319">319</clg-select-option>
            <clg-select-option value="320">320</clg-select-option>
            <clg-select-option value="321">321</clg-select-option>
            <clg-select-option value="322">322</clg-select-option>
            <clg-select-option value="323">323</clg-select-option>
            <clg-select-option value="324">324</clg-select-option>
            <clg-select-option value="325">325</clg-select-option>
            <clg-select-option value="326">326</clg-select-option>
            <clg-select-option value="327">327</clg-select-option>
            <clg-select-option value="328">328</clg-select-option>
            <clg-select-option value="329">329</clg-select-option>
            <clg-select-option value="330">330</clg-select-option>
            <clg-select-option value="331">331</clg-select-option>
            <clg-select-option value="332">332</clg-select-option>
            <clg-select-option value="333">333</clg-select-option>
            <clg-select-option value="334">334</clg-select-option>
            <clg-select-option value="335">335</clg-select-option>
            <clg-select-option value="336">336</clg-select-option>
            <clg-select-option value="337">337</clg-select-option>
            <clg-select-option value="338">338</clg-select-option>
            <clg-select-option value="339">339</clg-select-option>
            <clg-select-option value="340">340</clg-select-option>
            <clg-select-option value="341">341</clg-select-option>
            <clg-select-option value="342">342</clg-select-option>
            <clg-select-option value="343">343</clg-select-option>
            <clg-select-option value="344">344</clg-select-option>
            <clg-select-option value="345">345</clg-select-option>
            <clg-select-option value="346">346</clg-select-option>
            <clg-select-option value="347">347</clg-select-option>
            <clg-select-option value="348">348</clg-select-option>
            <clg-select-option value="349">349</clg-select-option>
            <clg-select-option value="350">350</clg-select-option>
            <clg-select-option value="351">351</clg-select-option>
            <clg-select-option value="352">352</clg-select-option>
            <clg-select-option value="353">353</clg-select-option>
            <clg-select-option value="354">354</clg-select-option>
            <clg-select-option value="355">355</clg-select-option>
            <clg-select-option value="356">356</clg-select-option>
            <clg-select-option value="357">357</clg-select-option>
            <clg-select-option value="358">358</clg-select-option>
            <clg-select-option value="359">359</clg-select-option>
            <clg-select-option value="360">360</clg-select-option>
            <clg-select-option value="361">361</clg-select-option>
            <clg-select-option value="362">362</clg-select-option>
            <clg-select-option value="363">363</clg-select-option>
            <clg-select-option value="364">364</clg-select-option>
            <clg-select-option value="365">365</clg-select-option>
            <clg-select-option value="366">366</clg-select-option>
            <clg-select-option value="367">367</clg-select-option>
            <clg-select-option value="368">368</clg-select-option>
            <clg-select-option value="369">369</clg-select-option>
            <clg-select-option value="370">370</clg-select-option>
            <clg-select-option value="371">371</clg-select-option>
            <clg-select-option value="372">372</clg-select-option>
            <clg-select-option value="373">373</clg-select-option>
            <clg-select-option value="374">374</clg-select-option>
            <clg-select-option value="375">375</clg-select-option>
            <clg-select-option value="376">376</clg-select-option>
            <clg-select-option value="377">377</clg-select-option>
            <clg-select-option value="378">378</clg-select-option>
            <clg-select-option value="379">379</clg-select-option>
            <clg-select-option value="380">380</clg-select-option>
            <clg-select-option value="381">381</clg-select-option>
            <clg-select-option value="382">382</clg-select-option>
            <clg-select-option value="383">383</clg-select-option>
            <clg-select-option value="384">384</clg-select-option>
            <clg-select-option value="385">385</clg-select-option>
            <clg-select-option value="386">386</clg-select-option>
            <clg-select-option value="387">387</clg-select-option>
            <clg-select-option value="388">388</clg-select-option>
            <clg-select-option value="389">389</clg-select-option>
            <clg-select-option value="390">390</clg-select-option>
            <clg-select-option value="391">391</clg-select-option>
            <clg-select-option value="392">392</clg-select-option>
            <clg-select-option value="393">393</clg-select-option>
            <clg-select-option value="394">394</clg-select-option>
            <clg-select-option value="395">395</clg-select-option>
            <clg-select-option value="396">396</clg-select-option>
            <clg-select-option value="397">397</clg-select-option>
            <clg-select-option value="398">398</clg-select-option>
            <clg-select-option value="399">399</clg-select-option>
            <clg-select-option value="400">400</clg-select-option>
            <clg-select-option value="401">401</clg-select-option>
            <clg-select-option value="402">402</clg-select-option>
            <clg-select-option value="403">403</clg-select-option>
            <clg-select-option value="404">404</clg-select-option>
            <clg-select-option value="405">405</clg-select-option>
            <clg-select-option value="406">406</clg-select-option>
            <clg-select-option value="407">407</clg-select-option>
            <clg-select-option value="408">408</clg-select-option>
            <clg-select-option value="409">409</clg-select-option>
            <clg-select-option value="410">410</clg-select-option>
            <clg-select-option value="411">411</clg-select-option>
            <clg-select-option value="412">412</clg-select-option>
            <clg-select-option value="413">413</clg-select-option>
            <clg-select-option value="414">414</clg-select-option>
            <clg-select-option value="415">415</clg-select-option>
            <clg-select-option value="416">416</clg-select-option>
            <clg-select-option value="417">417</clg-select-option>
            <clg-select-option value="418">418</clg-select-option>
            <clg-select-option value="419">419</clg-select-option>
            <clg-select-option value="420">420</clg-select-option>
            <clg-select-option value="421">421</clg-select-option>
            <clg-select-option value="422">422</clg-select-option>
            <clg-select-option value="423">423</clg-select-option>
            <clg-select-option value="424">424</clg-select-option>
            <clg-select-option value="425">425</clg-select-option>
            <clg-select-option value="426">426</clg-select-option>
            <clg-select-option value="427">427</clg-select-option>
            <clg-select-option value="428">428</clg-select-option>
            <clg-select-option value="429">429</clg-select-option>
            <clg-select-option value="430">430</clg-select-option>
            <clg-select-option value="431">431</clg-select-option>
            <clg-select-option value="432">432</clg-select-option>
            <clg-select-option value="433">433</clg-select-option>
            <clg-select-option value="434">434</clg-select-option>
            <clg-select-option value="435">435</clg-select-option>
            <clg-select-option value="436">436</clg-select-option>
            <clg-select-option value="437">437</clg-select-option>
            <clg-select-option value="438">438</clg-select-option>
            <clg-select-option value="439">439</clg-select-option>
            <clg-select-option value="440">440</clg-select-option>
            <clg-select-option value="441">441</clg-select-option>
            <clg-select-option value="442">442</clg-select-option>
            <clg-select-option value="443">443</clg-select-option>
            <clg-select-option value="444">444</clg-select-option>
            <clg-select-option value="445">445</clg-select-option>
            <clg-select-option value="446">446</clg-select-option>
            <clg-select-option value="447">447</clg-select-option>
            <clg-select-option value="448">448</clg-select-option>
            <clg-select-option value="449">449</clg-select-option>
            <clg-select-option value="450">450</clg-select-option>
            <clg-select-option value="451">451</clg-select-option>
            <clg-select-option value="452">452</clg-select-option>
            <clg-select-option value="453">453</clg-select-option>
            <clg-select-option value="454">454</clg-select-option>
            <clg-select-option value="455">455</clg-select-option>
            <clg-select-option value="456">456</clg-select-option>
            <clg-select-option value="457">457</clg-select-option>
            <clg-select-option value="458">458</clg-select-option>
            <clg-select-option value="459">459</clg-select-option>
            <clg-select-option value="460">460</clg-select-option>
            <clg-select-option value="461">461</clg-select-option>
            <clg-select-option value="462">462</clg-select-option>
            <clg-select-option value="463">463</clg-select-option>
            <clg-select-option value="464">464</clg-select-option>
            <clg-select-option value="465">465</clg-select-option>
            <clg-select-option value="466">466</clg-select-option>
            <clg-select-option value="467">467</clg-select-option>
            <clg-select-option value="468">468</clg-select-option>
            <clg-select-option value="469">469</clg-select-option>
            <clg-select-option value="470">470</clg-select-option>
            <clg-select-option value="471">471</clg-select-option>
            <clg-select-option value="472">472</clg-select-option>
            <clg-select-option value="473">473</clg-select-option>
            <clg-select-option value="474">474</clg-select-option>
            <clg-select-option value="475">475</clg-select-option>
            <clg-select-option value="476">476</clg-select-option>
            <clg-select-option value="477">477</clg-select-option>
            <clg-select-option value="478">478</clg-select-option>
            <clg-select-option value="479">479</clg-select-option>
            <clg-select-option value="480">480</clg-select-option>
            <clg-select-option value="481">481</clg-select-option>
            <clg-select-option value="482">482</clg-select-option>
            <clg-select-option value="483">483</clg-select-option>
            <clg-select-option value="484">484</clg-select-option>
            <clg-select-option value="485">485</clg-select-option>
            <clg-select-option value="486">486</clg-select-option>
            <clg-select-option value="487">487</clg-select-option>
            <clg-select-option value="488">488</clg-select-option>
            <clg-select-option value="489">489</clg-select-option>
            <clg-select-option value="490">490</clg-select-option>
            <clg-select-option value="491">491</clg-select-option>
            <clg-select-option value="492">492</clg-select-option>
            <clg-select-option value="493">493</clg-select-option>
            <clg-select-option value="494">494</clg-select-option>
            <clg-select-option value="495">495</clg-select-option>
            <clg-select-option value="496">496</clg-select-option>
            <clg-select-option value="497">497</clg-select-option>
            <clg-select-option value="498">498</clg-select-option>
            <clg-select-option value="499">499</clg-select-option>
            <clg-select-option value="500">500</clg-select-option>
            <clg-select-option value="501">501</clg-select-option>
            <clg-select-option value="502">502</clg-select-option>
            <clg-select-option value="503">503</clg-select-option>
            <clg-select-option value="504">504</clg-select-option>
            <clg-select-option value="505">505</clg-select-option>
            <clg-select-option value="506">506</clg-select-option>
            <clg-select-option value="507">507</clg-select-option>
            <clg-select-option value="508">508</clg-select-option>
            <clg-select-option value="509">509</clg-select-option>
            <clg-select-option value="510">510</clg-select-option>
            <clg-select-option value="511">511</clg-select-option>
            <clg-select-option value="512">512</clg-select-option>
            <clg-select-option value="513">513</clg-select-option>
            <clg-select-option value="514">514</clg-select-option>
            <clg-select-option value="515">515</clg-select-option>
            <clg-select-option value="516">516</clg-select-option>
            <clg-select-option value="517">517</clg-select-option>
            <clg-select-option value="518">518</clg-select-option>
            <clg-select-option value="519">519</clg-select-option>
            <clg-select-option value="520">520</clg-select-option>
            <clg-select-option value="521">521</clg-select-option>
            <clg-select-option value="522">522</clg-select-option>
            <clg-select-option value="523">523</clg-select-option>
            <clg-select-option value="524">524</clg-select-option>
            <clg-select-option value="525">525</clg-select-option>
            <clg-select-option value="526">526</clg-select-option>
            <clg-select-option value="527">527</clg-select-option>
            <clg-select-option value="528">528</clg-select-option>
            <clg-select-option value="529">529</clg-select-option>
            <clg-select-option value="530">530</clg-select-option>
            <clg-select-option value="531">531</clg-select-option>
            <clg-select-option value="532">532</clg-select-option>
            <clg-select-option value="533">533</clg-select-option>
            <clg-select-option value="534">534</clg-select-option>
            <clg-select-option value="535">535</clg-select-option>
            <clg-select-option value="536">536</clg-select-option>
            <clg-select-option value="537">537</clg-select-option>
            <clg-select-option value="538">538</clg-select-option>
            <clg-select-option value="539">539</clg-select-option>
            <clg-select-option value="540">540</clg-select-option>
            <clg-select-option value="541">541</clg-select-option>
            <clg-select-option value="542">542</clg-select-option>
            <clg-select-option value="543">543</clg-select-option>
            <clg-select-option value="544">544</clg-select-option>
            <clg-select-option value="545">545</clg-select-option>
            <clg-select-option value="546">546</clg-select-option>
            <clg-select-option value="547">547</clg-select-option>
            <clg-select-option value="548">548</clg-select-option>
            <clg-select-option value="549">549</clg-select-option>
            <clg-select-option value="550">550</clg-select-option>
            <clg-select-option value="551">551</clg-select-option>
            <clg-select-option value="552">552</clg-select-option>
            <clg-select-option value="553">553</clg-select-option>
            <clg-select-option value="554">554</clg-select-option>
            <clg-select-option value="555">555</clg-select-option>
            <clg-select-option value="556">556</clg-select-option>
            <clg-select-option value="557">557</clg-select-option>
            <clg-select-option value="558">558</clg-select-option>
            <clg-select-option value="559">559</clg-select-option>
            <clg-select-option value="560">560</clg-select-option>
            <clg-select-option value="561">561</clg-select-option>
            <clg-select-option value="562">562</clg-select-option>
            <clg-select-option value="563">563</clg-select-option>
            <clg-select-option value="564">564</clg-select-option>
            <clg-select-option value="565">565</clg-select-option>
            <clg-select-option value="566">566</clg-select-option>
            <clg-select-option value="567">567</clg-select-option>
            <clg-select-option value="568">568</clg-select-option>
            <clg-select-option value="569">569</clg-select-option>
            <clg-select-option value="570">570</clg-select-option>
            <clg-select-option value="571">571</clg-select-option>
            <clg-select-option value="572">572</clg-select-option>
            <clg-select-option value="573">573</clg-select-option>
            <clg-select-option value="574">574</clg-select-option>
            <clg-select-option value="575">575</clg-select-option>
            <clg-select-option value="576">576</clg-select-option>
            <clg-select-option value="577">577</clg-select-option>
            <clg-select-option value="578">578</clg-select-option>
            <clg-select-option value="579">579</clg-select-option>
            <clg-select-option value="580">580</clg-select-option>
            <clg-select-option value="581">581</clg-select-option>
            <clg-select-option value="582">582</clg-select-option>
            <clg-select-option value="583">583</clg-select-option>
            <clg-select-option value="584">584</clg-select-option>
            <clg-select-option value="585">585</clg-select-option>
            <clg-select-option value="586">586</clg-select-option>
            <clg-select-option value="587">587</clg-select-option>
            <clg-select-option value="588">588</clg-select-option>
            <clg-select-option value="589">589</clg-select-option>
            <clg-select-option value="590">590</clg-select-option>
            <clg-select-option value="591">591</clg-select-option>
            <clg-select-option value="592">592</clg-select-option>
            <clg-select-option value="593">593</clg-select-option>
            <clg-select-option value="594">594</clg-select-option>
            <clg-select-option value="595">595</clg-select-option>
            <clg-select-option value="596">596</clg-select-option>
            <clg-select-option value="597">597</clg-select-option>
            <clg-select-option value="598">598</clg-select-option>
            <clg-select-option value="599">599</clg-select-option>
            <clg-select-option value="600">600</clg-select-option>
            <clg-select-option value="601">601</clg-select-option>
            <clg-select-option value="602">602</clg-select-option>
            <clg-select-option value="603">603</clg-select-option>
            <clg-select-option value="604">604</clg-select-option>
            <clg-select-option value="605">605</clg-select-option>
            <clg-select-option value="606">606</clg-select-option>
            <clg-select-option value="607">607</clg-select-option>
            <clg-select-option value="608">608</clg-select-option>
            <clg-select-option value="609">609</clg-select-option>
            <clg-select-option value="610">610</clg-select-option>
            <clg-select-option value="611">611</clg-select-option>
            <clg-select-option value="612">612</clg-select-option>
            <clg-select-option value="613">613</clg-select-option>
            <clg-select-option value="614">614</clg-select-option>
            <clg-select-option value="615">615</clg-select-option>
            <clg-select-option value="616">616</clg-select-option>
            <clg-select-option value="617">617</clg-select-option>
            <clg-select-option value="618">618</clg-select-option>
            <clg-select-option value="619">619</clg-select-option>
            <clg-select-option value="620">620</clg-select-option>
            <clg-select-option value="621">621</clg-select-option>
            <clg-select-option value="622">622</clg-select-option>
            <clg-select-option value="623">623</clg-select-option>
            <clg-select-option value="624">624</clg-select-option>
            <clg-select-option value="625">625</clg-select-option>
            <clg-select-option value="626">626</clg-select-option>
            <clg-select-option value="627">627</clg-select-option>
            <clg-select-option value="628">628</clg-select-option>
            <clg-select-option value="629">629</clg-select-option>
            <clg-select-option value="630">630</clg-select-option>
            <clg-select-option value="631">631</clg-select-option>
            <clg-select-option value="632">632</clg-select-option>
            <clg-select-option value="633">633</clg-select-option>
            <clg-select-option value="634">634</clg-select-option>
            <clg-select-option value="635">635</clg-select-option>
            <clg-select-option value="636">636</clg-select-option>
            <clg-select-option value="637">637</clg-select-option>
            <clg-select-option value="638">638</clg-select-option>
            <clg-select-option value="639">639</clg-select-option>
            <clg-select-option value="640">640</clg-select-option>
            <clg-select-option value="641">641</clg-select-option>
            <clg-select-option value="642">642</clg-select-option>
            <clg-select-option value="643">643</clg-select-option>
            <clg-select-option value="644">644</clg-select-option>
            <clg-select-option value="645">645</clg-select-option>
            <clg-select-option value="646">646</clg-select-option>
            <clg-select-option value="647">647</clg-select-option>
            <clg-select-option value="648">648</clg-select-option>
            <clg-select-option value="649">649</clg-select-option>
            <clg-select-option value="650">650</clg-select-option>
            <clg-select-option value="651">651</clg-select-option>
            <clg-select-option value="652">652</clg-select-option>
            <clg-select-option value="653">653</clg-select-option>
            <clg-select-option value="654">654</clg-select-option>
            <clg-select-option value="655">655</clg-select-option>
            <clg-select-option value="656">656</clg-select-option>
            <clg-select-option value="657">657</clg-select-option>
            <clg-select-option value="658">658</clg-select-option>
            <clg-select-option value="659">659</clg-select-option>
            <clg-select-option value="660">660</clg-select-option>
            <clg-select-option value="661">661</clg-select-option>
            <clg-select-option value="662">662</clg-select-option>
            <clg-select-option value="663">663</clg-select-option>
            <clg-select-option value="664">664</clg-select-option>
            <clg-select-option value="665">665</clg-select-option>
            <clg-select-option value="666">666</clg-select-option>
            <clg-select-option value="667">667</clg-select-option>
            <clg-select-option value="668">668</clg-select-option>
            <clg-select-option value="669">669</clg-select-option>
            <clg-select-option value="670">670</clg-select-option>
            <clg-select-option value="671">671</clg-select-option>
            <clg-select-option value="672">672</clg-select-option>
            <clg-select-option value="673">673</clg-select-option>
            <clg-select-option value="674">674</clg-select-option>
            <clg-select-option value="675">675</clg-select-option>
            <clg-select-option value="676">676</clg-select-option>
            <clg-select-option value="677">677</clg-select-option>
            <clg-select-option value="678">678</clg-select-option>
            <clg-select-option value="679">679</clg-select-option>
            <clg-select-option value="680">680</clg-select-option>
            <clg-select-option value="681">681</clg-select-option>
            <clg-select-option value="682">682</clg-select-option>
            <clg-select-option value="683">683</clg-select-option>
            <clg-select-option value="684">684</clg-select-option>
            <clg-select-option value="685">685</clg-select-option>
            <clg-select-option value="686">686</clg-select-option>
            <clg-select-option value="687">687</clg-select-option>
            <clg-select-option value="688">688</clg-select-option>
            <clg-select-option value="689">689</clg-select-option>
            <clg-select-option value="690">690</clg-select-option>
            <clg-select-option value="691">691</clg-select-option>
            <clg-select-option value="692">692</clg-select-option>
            <clg-select-option value="693">693</clg-select-option>
            <clg-select-option value="694">694</clg-select-option>
            <clg-select-option value="695">695</clg-select-option>
            <clg-select-option value="696">696</clg-select-option>
            <clg-select-option value="697">697</clg-select-option>
            <clg-select-option value="698">698</clg-select-option>
            <clg-select-option value="699">699</clg-select-option>
            <clg-select-option value="700">700</clg-select-option>
            <clg-select-option value="701">701</clg-select-option>
            <clg-select-option value="702">702</clg-select-option>
            <clg-select-option value="703">703</clg-select-option>
            <clg-select-option value="704">704</clg-select-option>
            <clg-select-option value="705">705</clg-select-option>
            <clg-select-option value="706">706</clg-select-option>
            <clg-select-option value="707">707</clg-select-option>
            <clg-select-option value="708">708</clg-select-option>
            <clg-select-option value="709">709</clg-select-option>
            <clg-select-option value="710">710</clg-select-option>
            <clg-select-option value="711">711</clg-select-option>
            <clg-select-option value="712">712</clg-select-option>
            <clg-select-option value="713">713</clg-select-option>
            <clg-select-option value="714">714</clg-select-option>
            <clg-select-option value="715">715</clg-select-option>
            <clg-select-option value="716">716</clg-select-option>
            <clg-select-option value="717">717</clg-select-option>
            <clg-select-option value="718">718</clg-select-option>
            <clg-select-option value="719">719</clg-select-option>
            <clg-select-option value="720">720</clg-select-option>
            <clg-select-option value="721">721</clg-select-option>
            <clg-select-option value="722">722</clg-select-option>
            <clg-select-option value="723">723</clg-select-option>
            <clg-select-option value="724">724</clg-select-option>
            <clg-select-option value="725">725</clg-select-option>
            <clg-select-option value="726">726</clg-select-option>
            <clg-select-option value="727">727</clg-select-option>
            <clg-select-option value="728">728</clg-select-option>
            <clg-select-option value="729">729</clg-select-option>
            <clg-select-option value="730">730</clg-select-option>
            <clg-select-option value="731">731</clg-select-option>
            <clg-select-option value="732">732</clg-select-option>
            <clg-select-option value="733">733</clg-select-option>
            <clg-select-option value="734">734</clg-select-option>
            <clg-select-option value="735">735</clg-select-option>
            <clg-select-option value="736">736</clg-select-option>
            <clg-select-option value="737">737</clg-select-option>
            <clg-select-option value="738">738</clg-select-option>
            <clg-select-option value="739">739</clg-select-option>
            <clg-select-option value="740">740</clg-select-option>
            <clg-select-option value="741">741</clg-select-option>
            <clg-select-option value="742">742</clg-select-option>
            <clg-select-option value="743">743</clg-select-option>
            <clg-select-option value="744">744</clg-select-option>
            <clg-select-option value="745">745</clg-select-option>
            <clg-select-option value="746">746</clg-select-option>
            <clg-select-option value="747">747</clg-select-option>
            <clg-select-option value="748">748</clg-select-option>
            <clg-select-option value="749">749</clg-select-option>
            <clg-select-option value="750">750</clg-select-option>
            <clg-select-option value="751">751</clg-select-option>
            <clg-select-option value="752">752</clg-select-option>
            <clg-select-option value="753">753</clg-select-option>
            <clg-select-option value="754">754</clg-select-option>
            <clg-select-option value="755">755</clg-select-option>
            <clg-select-option value="756">756</clg-select-option>
            <clg-select-option value="757">757</clg-select-option>
            <clg-select-option value="758">758</clg-select-option>
            <clg-select-option value="759">759</clg-select-option>
            <clg-select-option value="760">760</clg-select-option>
            <clg-select-option value="761">761</clg-select-option>
            <clg-select-option value="762">762</clg-select-option>
            <clg-select-option value="763">763</clg-select-option>
            <clg-select-option value="764">764</clg-select-option>
            <clg-select-option value="765">765</clg-select-option>
            <clg-select-option value="766">766</clg-select-option>
            <clg-select-option value="767">767</clg-select-option>
            <clg-select-option value="768">768</clg-select-option>
            <clg-select-option value="769">769</clg-select-option>
            <clg-select-option value="770">770</clg-select-option>
            <clg-select-option value="771">771</clg-select-option>
            <clg-select-option value="772">772</clg-select-option>
            <clg-select-option value="773">773</clg-select-option>
            <clg-select-option value="774">774</clg-select-option>
            <clg-select-option value="775">775</clg-select-option>
            <clg-select-option value="776">776</clg-select-option>
            <clg-select-option value="777">777</clg-select-option>
            <clg-select-option value="778">778</clg-select-option>
            <clg-select-option value="779">779</clg-select-option>
            <clg-select-option value="780">780</clg-select-option>
            <clg-select-option value="781">781</clg-select-option>
            <clg-select-option value="782">782</clg-select-option>
            <clg-select-option value="783">783</clg-select-option>
            <clg-select-option value="784">784</clg-select-option>
            <clg-select-option value="785">785</clg-select-option>
            <clg-select-option value="786">786</clg-select-option>
            <clg-select-option value="787">787</clg-select-option>
            <clg-select-option value="788">788</clg-select-option>
            <clg-select-option value="789">789</clg-select-option>
            <clg-select-option value="790">790</clg-select-option>
            <clg-select-option value="791">791</clg-select-option>
            <clg-select-option value="792">792</clg-select-option>
            <clg-select-option value="793">793</clg-select-option>
            <clg-select-option value="794">794</clg-select-option>
            <clg-select-option value="795">795</clg-select-option>
            <clg-select-option value="796">796</clg-select-option>
            <clg-select-option value="797">797</clg-select-option>
            <clg-select-option value="798">798</clg-select-option>
            <clg-select-option value="799">799</clg-select-option>
            <clg-select-option value="800">800</clg-select-option>
            <clg-select-option value="801">801</clg-select-option>
            <clg-select-option value="802">802</clg-select-option>
            <clg-select-option value="803">803</clg-select-option>
            <clg-select-option value="804">804</clg-select-option>
            <clg-select-option value="805">805</clg-select-option>
            <clg-select-option value="806">806</clg-select-option>
            <clg-select-option value="807">807</clg-select-option>
            <clg-select-option value="808">808</clg-select-option>
            <clg-select-option value="809">809</clg-select-option>
            <clg-select-option value="810">810</clg-select-option>
            <clg-select-option value="811">811</clg-select-option>
            <clg-select-option value="812">812</clg-select-option>
            <clg-select-option value="813">813</clg-select-option>
            <clg-select-option value="814">814</clg-select-option>
            <clg-select-option value="815">815</clg-select-option>
            <clg-select-option value="816">816</clg-select-option>
            <clg-select-option value="817">817</clg-select-option>
            <clg-select-option value="818">818</clg-select-option>
            <clg-select-option value="819">819</clg-select-option>
            <clg-select-option value="820">820</clg-select-option>
            <clg-select-option value="821">821</clg-select-option>
            <clg-select-option value="822">822</clg-select-option>
            <clg-select-option value="823">823</clg-select-option>
            <clg-select-option value="824">824</clg-select-option>
            <clg-select-option value="825">825</clg-select-option>
            <clg-select-option value="826">826</clg-select-option>
            <clg-select-option value="827">827</clg-select-option>
            <clg-select-option value="828">828</clg-select-option>
            <clg-select-option value="829">829</clg-select-option>
            <clg-select-option value="830">830</clg-select-option>
            <clg-select-option value="831">831</clg-select-option>
            <clg-select-option value="832">832</clg-select-option>
            <clg-select-option value="833">833</clg-select-option>
            <clg-select-option value="834">834</clg-select-option>
            <clg-select-option value="835">835</clg-select-option>
            <clg-select-option value="836">836</clg-select-option>
            <clg-select-option value="837">837</clg-select-option>
            <clg-select-option value="838">838</clg-select-option>
            <clg-select-option value="839">839</clg-select-option>
            <clg-select-option value="840">840</clg-select-option>
            <clg-select-option value="841">841</clg-select-option>
            <clg-select-option value="842">842</clg-select-option>
            <clg-select-option value="843">843</clg-select-option>
            <clg-select-option value="844">844</clg-select-option>
            <clg-select-option value="845">845</clg-select-option>
            <clg-select-option value="846">846</clg-select-option>
            <clg-select-option value="847">847</clg-select-option>
            <clg-select-option value="848">848</clg-select-option>
            <clg-select-option value="849">849</clg-select-option>
            <clg-select-option value="850">850</clg-select-option>
            <clg-select-option value="851">851</clg-select-option>
            <clg-select-option value="852">852</clg-select-option>
            <clg-select-option value="853">853</clg-select-option>
            <clg-select-option value="854">854</clg-select-option>
            <clg-select-option value="855">855</clg-select-option>
            <clg-select-option value="856">856</clg-select-option>
            <clg-select-option value="857">857</clg-select-option>
            <clg-select-option value="858">858</clg-select-option>
            <clg-select-option value="859">859</clg-select-option>
            <clg-select-option value="860">860</clg-select-option>
            <clg-select-option value="861">861</clg-select-option>
            <clg-select-option value="862">862</clg-select-option>
            <clg-select-option value="863">863</clg-select-option>
            <clg-select-option value="864">864</clg-select-option>
            <clg-select-option value="865">865</clg-select-option>
            <clg-select-option value="866">866</clg-select-option>
            <clg-select-option value="867">867</clg-select-option>
            <clg-select-option value="868">868</clg-select-option>
            <clg-select-option value="869">869</clg-select-option>
            <clg-select-option value="870">870</clg-select-option>
            <clg-select-option value="871">871</clg-select-option>
            <clg-select-option value="872">872</clg-select-option>
            <clg-select-option value="873">873</clg-select-option>
            <clg-select-option value="874">874</clg-select-option>
            <clg-select-option value="875">875</clg-select-option>
            <clg-select-option value="876">876</clg-select-option>
            <clg-select-option value="877">877</clg-select-option>
            <clg-select-option value="878">878</clg-select-option>
            <clg-select-option value="879">879</clg-select-option>
            <clg-select-option value="880">880</clg-select-option>
            <clg-select-option value="881">881</clg-select-option>
            <clg-select-option value="882">882</clg-select-option>
            <clg-select-option value="883">883</clg-select-option>
            <clg-select-option value="884">884</clg-select-option>
            <clg-select-option value="885">885</clg-select-option>
            <clg-select-option value="886">886</clg-select-option>
            <clg-select-option value="887">887</clg-select-option>
            <clg-select-option value="888">888</clg-select-option>
            <clg-select-option value="889">889</clg-select-option>
            <clg-select-option value="890">890</clg-select-option>
            <clg-select-option value="891">891</clg-select-option>
            <clg-select-option value="892">892</clg-select-option>
            <clg-select-option value="893">893</clg-select-option>
            <clg-select-option value="894">894</clg-select-option>
            <clg-select-option value="895">895</clg-select-option>
            <clg-select-option value="896">896</clg-select-option>
            <clg-select-option value="897">897</clg-select-option>
            <clg-select-option value="898">898</clg-select-option>
            <clg-select-option value="899">899</clg-select-option>
            <clg-select-option value="900">900</clg-select-option>
            <clg-select-option value="901">901</clg-select-option>
            <clg-select-option value="902">902</clg-select-option>
            <clg-select-option value="903">903</clg-select-option>
            <clg-select-option value="904">904</clg-select-option>
            <clg-select-option value="905">905</clg-select-option>
            <clg-select-option value="906">906</clg-select-option>
            <clg-select-option value="907">907</clg-select-option>
            <clg-select-option value="908">908</clg-select-option>
            <clg-select-option value="909">909</clg-select-option>
            <clg-select-option value="910">910</clg-select-option>
            <clg-select-option value="911">911</clg-select-option>
            <clg-select-option value="912">912</clg-select-option>
            <clg-select-option value="913">913</clg-select-option>
            <clg-select-option value="914">914</clg-select-option>
            <clg-select-option value="915">915</clg-select-option>
            <clg-select-option value="916">916</clg-select-option>
            <clg-select-option value="917">917</clg-select-option>
            <clg-select-option value="918">918</clg-select-option>
            <clg-select-option value="919">919</clg-select-option>
            <clg-select-option value="920">920</clg-select-option>
            <clg-select-option value="921">921</clg-select-option>
            <clg-select-option value="922">922</clg-select-option>
            <clg-select-option value="923">923</clg-select-option>
            <clg-select-option value="924">924</clg-select-option>
            <clg-select-option value="925">925</clg-select-option>
            <clg-select-option value="926">926</clg-select-option>
            <clg-select-option value="927">927</clg-select-option>
            <clg-select-option value="928">928</clg-select-option>
            <clg-select-option value="929">929</clg-select-option>
            <clg-select-option value="930">930</clg-select-option>
            <clg-select-option value="931">931</clg-select-option>
            <clg-select-option value="932">932</clg-select-option>
            <clg-select-option value="933">933</clg-select-option>
            <clg-select-option value="934">934</clg-select-option>
            <clg-select-option value="935">935</clg-select-option>
            <clg-select-option value="936">936</clg-select-option>
            <clg-select-option value="937">937</clg-select-option>
            <clg-select-option value="938">938</clg-select-option>
            <clg-select-option value="939">939</clg-select-option>
            <clg-select-option value="940">940</clg-select-option>
            <clg-select-option value="941">941</clg-select-option>
            <clg-select-option value="942">942</clg-select-option>
            <clg-select-option value="943">943</clg-select-option>
            <clg-select-option value="944">944</clg-select-option>
            <clg-select-option value="945">945</clg-select-option>
            <clg-select-option value="946">946</clg-select-option>
            <clg-select-option value="947">947</clg-select-option>
            <clg-select-option value="948">948</clg-select-option>
            <clg-select-option value="949">949</clg-select-option>
            <clg-select-option value="950">950</clg-select-option>
            <clg-select-option value="951">951</clg-select-option>
            <clg-select-option value="952">952</clg-select-option>
            <clg-select-option value="953">953</clg-select-option>
            <clg-select-option value="954">954</clg-select-option>
            <clg-select-option value="955">955</clg-select-option>
            <clg-select-option value="956">956</clg-select-option>
            <clg-select-option value="957">957</clg-select-option>
            <clg-select-option value="958">958</clg-select-option>
            <clg-select-option value="959">959</clg-select-option>
            <clg-select-option value="960">960</clg-select-option>
            <clg-select-option value="961">961</clg-select-option>
            <clg-select-option value="962">962</clg-select-option>
            <clg-select-option value="963">963</clg-select-option>
            <clg-select-option value="964">964</clg-select-option>
            <clg-select-option value="965">965</clg-select-option>
            <clg-select-option value="966">966</clg-select-option>
            <clg-select-option value="967">967</clg-select-option>
            <clg-select-option value="968">968</clg-select-option>
            <clg-select-option value="969">969</clg-select-option>
            <clg-select-option value="970">970</clg-select-option>
            <clg-select-option value="971">971</clg-select-option>
            <clg-select-option value="972">972</clg-select-option>
            <clg-select-option value="973">973</clg-select-option>
            <clg-select-option value="974">974</clg-select-option>
            <clg-select-option value="975">975</clg-select-option>
            <clg-select-option value="976">976</clg-select-option>
            <clg-select-option value="977">977</clg-select-option>
            <clg-select-option value="978">978</clg-select-option>
            <clg-select-option value="979">979</clg-select-option>
            <clg-select-option value="980">980</clg-select-option>
            <clg-select-option value="981">981</clg-select-option>
            <clg-select-option value="982">982</clg-select-option>
            <clg-select-option value="983">983</clg-select-option>
            <clg-select-option value="984">984</clg-select-option>
            <clg-select-option value="985">985</clg-select-option>
            <clg-select-option value="986">986</clg-select-option>
            <clg-select-option value="987">987</clg-select-option>
            <clg-select-option value="988">988</clg-select-option>
            <clg-select-option value="989">989</clg-select-option>
            <clg-select-option value="990">990</clg-select-option>
            <clg-select-option value="991">991</clg-select-option>
            <clg-select-option value="992">992</clg-select-option>
            <clg-select-option value="993">993</clg-select-option>
            <clg-select-option value="994">994</clg-select-option>
            <clg-select-option value="995">995</clg-select-option>
            <clg-select-option value="996">996</clg-select-option>
            <clg-select-option value="997">997</clg-select-option>
            <clg-select-option value="998">998</clg-select-option>
            <clg-select-option value="999">999</clg-select-option>
    </clg-select>
</div>
</div>
    </div>
    

        <div class="wt-display-flex-xs wt-flex-direction-column-xs wt-flex-wrap wt-flex-direction-column-lg wt-flex-gap-xs-2">

        
    
    

<div class="wt-display-none" id="mao-button-disabled-text-div">
    <p class="wt-text-body-body wt-sem-text-secondary wt-text-center-xs">
        You can only make an offer when buying a single item
    </p>
</div>
        <div data-appears-component-name="add_to_cart_form">
<div class="wt-validation wt-flex-xs-1" data-buy-box-region="add_to_cart_form">
        <form action="/cart/listing.php" method="post" class="add-to-cart-form" data-buy-box-add-to-cart-form>
            <input type="hidden" name="listing_id" value="4570646531" />
            <input type="hidden" name="ref" value="listing_page" />
            <input type="hidden" name="listing_page_guid" value="" />
            <input type="hidden" name="_nnc" value="3:1798149356:vheM2RzcxKZSnM2bge1EJ1KTLmEg:a400899df459b3ac6b3cc9e5077dde9053e353725a38c14328a5db08dc8ee59e" class="wt-display-none" />
                <input type="hidden"
    name="listing_inventory_id"
    value=""
/>
                <input type="hidden" name="shipping_method_id" value="" />
                <input type="hidden" name="quantity" value="1" />
                <input type="hidden" name="_nnc" value="3:1798149356:vheM2RzcxKZSnM2bge1EJ1KTLmEg:a400899df459b3ac6b3cc9e5077dde9053e353725a38c14328a5db08dc8ee59e" class="wt-display-none" />
            <div class="wt-width-full" data-add-to-cart-button="" data-selector="add-to-cart-button">
<button data-clg-id="WtButton" class="wt-btn wt-btn--filled wt-width-full wt-no-wrap" type="submit">
            <span>Add to cart</>
        
    <div data-clg-id="WtSpinner" class="wt-spinner wt-spinner--01" aria-live="assertive" role="alert">
        <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle fill="transparent" cx="12" cy="12" r="10"/></svg></span>
        Loading
    </div>


</button>
</div>
        </form>
        
            <p class="purchase-accept-terms wt-display-none wt-mt-xs-2 wt-sem-text-primary wt-text-body-small wt-width-full"></p>
</div>
</div>
    </div>
    
</div>
            <div class="wt-display-flex-xs wt-flex-direction-column-xs wt-flex-direction-row-md wt-flex-direction-column-lg wt-flex-gap-md-2 wt-flex-gap-lg-0 wt-justify-content-space-between">
                
                
            </div>
            
                <div class="wt-mt-xs-3">
                    <div data-appears-component-name="secondary_nudges" data-appears-event-data='{"signal_identifier":"star_seller","region_id":29,"region_identifier":"secondary_nudges","page_or_screen":"listing","listing_id":4570646531}'>
<div class="wt-display-flex-xs wt-align-items-center wt-mt-xs-2">
        <div class="wt-pr-xs-2" data-add-class-when-in-view="is-in-view">
            <span class="inline-svg wt-display-flex-xs"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" cache-id="ca29373808df4f9eaa432cd66b455877" viewBox="0 0 24 24" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" height="48" width="48" aria-hidden="true" focusable="false">
    <style>
            .is-in-view #lp-collage-star-seller-badge-left {
                animation: lp-collage-star-seller-badge-left__to 2000ms linear 1 normal forwards
            }

            @keyframes lp-collage-star-seller-badge-left__to {
                0% {
                    transform: translate(3.4px, 12.4px)
                }
                50% {
                    transform: translate(3.4px, 12.4px)
                }
                75% {
                    transform: translate(3.2px, 12.4px)
                }
                100% {
                    transform: translate(3.2px, 12.4px)
                }
            }

            .is-in-view #e2oQ4aPtn8x2 {
                animation: e2oQ4aPtn8x2_c_o 2000ms linear 1 normal forwards
            }

            @keyframes e2oQ4aPtn8x2_c_o {
                0% {
                    opacity: 0
                }
                50% {
                    opacity: 0
                }
                75% {
                    opacity: 1
                }
                100% {
                    opacity: 1
                }
            }

            .is-in-view #lp-collage-star-seller-badge-right {
                animation: lp-collage-star-seller-badge-right__to 2000ms linear 1 normal forwards
            }

            @keyframes lp-collage-star-seller-badge-right__to {
                0% {
                    transform: translate(20.6px, 12.4px)
                }
                50% {
                    transform: translate(20.6px, 12.4px)
                }
                75% {
                    transform: translate(20.8px, 12.4px)
                }
                100% {
                    transform: translate(20.8px, 12.4px)
                }
            }

            .is-in-view #e2oQ4aPtn8x8 {
                animation: e2oQ4aPtn8x8_c_o 2000ms linear 1 normal forwards
            }

            @keyframes e2oQ4aPtn8x8_c_o {
                0% {
                    opacity: 0
                }
                50% {
                    opacity: 0
                }
                75% {
                    opacity: 1
                }
                100% {
                    opacity: 1
                }
            }

            .is-in-view #lp-collage-star-seller {
                animation: lp-collage-star-seller__tr 2000ms linear 1 normal forwards
            }

            @keyframes lp-collage-star-seller__tr {
                0% {
                    transform: translate(12px, 12px) rotate(-145deg);
                    animation-timing-function: cubic-bezier(0.42, 0, 0.58, 1)
                }
                50% {
                    transform: translate(12px, 12px) rotate(0deg)
                }
                100% {
                    transform: translate(12px, 12px) rotate(0deg)
                }
            }
    </style>
    <g id="lp-collage-star-seller-badge-left" transform="translate(3.4,12.4)">
        <g id="e2oQ4aPtn8x2" transform="translate(-3.4,-12.4)" opacity="0">
            <g id="e2oQ4aPtn8x3">
                <g id="e2oQ4aPtn8x4">
                    <polygon id="e2oQ4aPtn8x5" points="2.5,15.8 2,13.9 4.5,13.8 4.8,14.7" fill="#654B77" stroke="none" stroke-width="1" stroke-miterlimit="1"/>
                </g>
                <g id="e2oQ4aPtn8x6">
                    <polygon id="e2oQ4aPtn8x7" points="4.8,10.1 4.5,11.1 2,10.9 2.5,9" fill="#654B77" stroke="none" stroke-width="1" stroke-miterlimit="1"/>
                </g>
            </g>
        </g>
    </g>
    <g id="lp-collage-star-seller-badge-right" transform="translate(20.6,12.4)">
        <g id="e2oQ4aPtn8x8" transform="translate(-20.6,-12.4)" opacity="0">
            <g id="e2oQ4aPtn8x9">
                <polygon id="e2oQ4aPtn8x10" points="19.5,11.1 19.2,10.1 21.5,9 22,10.9" fill="var(--clg-color-pal-lavender-700, #654B77 )" stroke="none" stroke-width="1" stroke-miterlimit="1"/>
            </g>
            <g id="e2oQ4aPtn8x11">
                <polygon id="e2oQ4aPtn8x12" points="22,13.9 21.5,15.8 19.2,14.7 19.5,13.8" fill="var(--clg-color-pal-lavender-700, #654B77 )" stroke="none" stroke-width="1" stroke-miterlimit="1"/>
            </g>
        </g>
    </g>
    <g id="lp-collage-star-seller" transform="translate(12,12) rotate(-145)">
        <g id="e2oQ4aPtn8x13" transform="translate(-12,-12)">
            <g id="e2oQ4aPtn8x14">
                <path id="e2oQ4aPtn8x15" d="M17.6,8.8L16.1,7.9L15.2,6.4L13.5,6.4L12,5.5L10.5,6.4L8.7,6.4L7.9,7.9L6.4,8.8L6.4,10.5L5.5,12L6.4,13.5L6.4,15.2L7.9,16.1L8.8,17.6L10.5,17.6L12,18.5L13.5,17.6L15.2,17.6L16.1,16.1L17.6,15.2L17.6,13.5L18.5,12L17.6,10.5L17.6,8.8ZM13.7,12.7L14.2,14.9C14.1,15,14.1,15,13.9,15.1L12,14L10.1,15.2C10,15.1,10,15.1,9.8,15L10.3,12.8L8.6,11.3C8.7,11.1,8.7,11.1,8.7,11L11,10.8L11.9,8.7C12.1,8.7,12.1,8.7,12.2,8.7L13.1,10.8L15.4,11C15.5,11.2,15.5,11.2,15.5,11.3L13.7,12.7Z" fill="var(--clg-color-sem-background-surface-star-seller-dark, #9560B8)" stroke="none" stroke-width="1" stroke-miterlimit="1"/>
            </g>
        </g>
    </g>
</svg></span>
        </div>
    <div class="wt-display-flex-xs wt-flex-direction-column-xs">
        
        <p class="wt-text-caption">
            <strong>Star Seller.</strong> This seller consistently earned 5-star reviews, shipped on time, and replied quickly to any messages they received.
        </p>
    </div>
</div>
</div>
                </div>
        </div>
        
    </div>
</div>
<div class="listing-info info-col description-right wt-order-xs-5">
    <div class="wt-flex-lg-3 wt-order-xs-1 wt-order-lg-3 wt-max-width-full wt-pl-md-4 wt-pr-md-4 wt-pl-lg-0 wt-pr-lg-5 wt-pl-xs-2 wt-pr-xs-2">
        <div data-adaptive-module="product_details" data-appears-component-name="lp_adaptive_module" data-appears-event-data='{"module_id":"product_details"}' style="display:contents">
    <div id="product_details_accordion" class="anchor-pill__scroll-target"><div data-appears-component-name="product_details">
<div id="product_details" data-sticky-nav-section="item_details">
    <div class="wt-content-toggle anchor-pill__content-toggle lp-cs-section-toggle" data-selector="info-section-content-toggle">
<button data-clg-id="WtButton" class="wt-btn wt-btn--transparent wt-content-toggle--btn wt-content-toggle--with-icon wt-width-full wt-content-toggle--flush lp-cs-section-btn wt-pal-grid-pt-xs-150 wt-pal-grid-pb-xs-150" data-selector="info-section-trigger-product-details" data-wt-content-toggle="true" data-animate="true" data-default-open="true" aria-controls="product_details_content_toggle">
                <span class="wt-flex-xs-auto wt-width-full wt-text-title-large wt-pal-grid-pt-xs-100 wt-pal-grid-pb-xs-100">
                <h2>
                    Details
                </h2>
            </span>
            <span class="wt-content-toggle--btn__icon"></span>

</button>

        <div id="product_details_content_toggle"
             class="wt-content-toggle__body anchor-pill__scroll-target"
             aria-hidden="false"
        >
            <div 
                class="wt-mb-xs-4"
            >
                <div data-appears-component-name="highlights" data-appears-event-data='{"highlights_count":1,"highlight_types":"handmade","is_elp":false,"is_d2p":false}'>
<div class="wt-mt-xs-2">
    <h3 class="wt-text-title wt-mb-xs-1">Highlights</h3>
    <ul
        class="wt-block-grid-xs-1 wt-text-body-small lp-highlights--bulleted wt-pl-xs-0 wt-mb-xs-3"
        data-selector ="product-details-highlights"
        >
        <li class="wt-block-grid__item wt-display-flex-xs wt-align-items-flex-start">
            <div><clg-icon name="sellerdesigned" class="wt-nudge-b-2"><template shadowrootmode="open"><style>:host{box-sizing:border-box}:host *,:host ::after,:host ::before{box-sizing:inherit}:host([hidden]:not([hidden=until-found])),[hidden]:not([hidden=until-found]){display:none!important}svg{display:block;fill:var(--clg-icon-fill-color,currentColor);height:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));width:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));aspect-ratio:1/1}</style><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.75 14.001 21.5 14.002A.5.5 0 0 1 22 14.502V14.663A.5.5 0 0 1 21.686 15.128L18.117 16.556 22.908 20.55A1 1 0 0 1 22.976 22.025L22.024 22.978A1 1 0 0 1 20.55 22.91L16.555 18.117 15.127 21.687A.5.5 0 0 1 14.662 22.002H14.5A.5.5 0 0 1 14 21.501V14.751A.75.75 0 0 1 14.75 14.001"/><path d="M7 2A1 1 0 0 1 8 3V3.875H16V3A1 1 0 0 1 17 2H21A1 1 0 0 1 22 3V7A1 1 0 0 1 21 8H20.125V11.5A.5.5 0 0 1 19.625 12H18.375A.5.5 0 0 1 17.875 11.5V8H17A1 1 0 0 1 16 7V6.125H8V7A1 1 0 0 1 7 8H6.125V16H7A1 1 0 0 1 8 17V17.875H11.5A.5.5 0 0 1 12 18.375V19.625A.5.5 0 0 1 11.5 20.125H8V21A1 1 0 0 1 7 22H3A1 1 0 0 1 2 21V17A1 1 0 0 1 3 16H3.875V8H3A1 1 0 0 1 2 7V3A1 1 0 0 1 3 2z"/></svg></div>
</template></clg-icon></div>
        <div class="wt-ml-xs-1 how-its-made-label-product-details">
                Designed by <a href="https://www.etsy.com/shop/FoggySnailStudio" target="_blank" class="wt-text-link-no-underline wt-text-title-small"> FoggySnailStudio</a>
        </div>
</li>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
    </ul>
</div>
</div>

<h3 class="wt-text-title">Description</h3>
<div class="wt-mt-xs-2">
    
</div>
<div data-id="description-text" class="wt-pal-grid-pb-xs-050">
    <div
            id="content-toggle-product-details-read-more"
            class="wt-content-toggle__body wt-content-toggle__body--truncated lp-description-truncated wt-text-body-small"
    >
        <p data-product-details-description-text-content data-rich-description-heading="h4" class="wt-text-body-small wt-break-word">
            Get ready to make some sawdust with this hilarious goose woodworking T-shirt or cozy sweatshirt, perfect for any DIY enthusiast. Featuring a charming goose in a beanie with a saw and plank, this unique apparel celebrates the spirit of crafting and hands-on projects. It&#39;s an ideal and thoughtful present for carpenters, crafters, hobbyists, or anyone who loves a good laugh, making it perfect for Father&#39;s Day, birthdays, or just because.<br><br>Product Features for Comfort Colors 1717:<br><br>Fabrication: Medium fabric (6.1 oz/yd² (206.8 g/m²)). Garment-dyed fabric. 100% ring-spun cotton<br>Fit: Relaxed fit<br>Sizing: Unisex Sizing<br>Label: Sewn-in twill label<br><br><br>Product Features for Gildan 18000:<br><br>Fabrication: Medium-heavy fabric (8.0 oz/yd² (271.25 g/m²)), 50% cotton, 50% polyester<br>Seams: Without side seams<br>Fit: Loose fit<br>Sizing: Unisex Sizing<br>Label: Sewn-in label
        </p>
        
    </div>
    <div class="wt-text-center-xs">
        <button
        type="button"
        class="wt-content-toggle--btn wt-btn wt-btn--small wt-btn--tertiary wt-width-full wt-pal-grid-mt-xs-200 lp-description-more"
        data-wt-content-toggle
        data-read-more-label-closed="Show more"
        data-read-more-label-open="Show less"
        data-show-more-events
        data-read-more="true"
        aria-controls="content-toggle-product-details-read-more"
        data-default-open="false"
        >
            Show more
        </button>
    </div>
</div>
            </div>
        </div>
    </div>
</div>
</div></div>
</div><div data-adaptive-module="shipping_and_returns" data-appears-component-name="lp_adaptive_module" data-appears-event-data='{"module_id":"shipping_and_returns"}' style="display:contents">
    <div id="shipping_and_returns_accordion" class="anchor-pill__scroll-target" data-sticky-nav-section="shipping"><div data-appears-component-name="listing_shipping_section" data-appears-event-data='{"shipping_price_usd":1199,"listing_id":4570646531,"destination_country_id":171,"listing_shipping_origin":209,"listing_shipping_origin_postal_code":"89183","listing_state":0,"is_domestic":false,"is_calculated":false,"listing_price_usd":2400,"original_shipping_price_usd":1199,"ship_to_region":"PE","ship_to_postal_code":null,"is_buyer_promise_eligible":false,"has_buyer_promise_free_shipping":false}'>
<div data-appears-component-name="listing_page_policy_shipping_variant" data-appears-event-data='{"estimated_delivery_date_days_from_now_min":18,"estimated_delivery_date_days_from_now_max":50}'>
<div data-appears-component-name="shipping_and_returns">
<div id="shipping_and_returns" data-sticky-nav-section="shipping">
    <div class="wt-content-toggle anchor-pill__content-toggle lp-cs-section-toggle" data-selector="info-section-content-toggle">
<button data-clg-id="WtButton" class="wt-btn wt-btn--transparent wt-content-toggle--btn wt-content-toggle--with-icon wt-width-full wt-content-toggle--flush lp-cs-section-btn wt-pal-grid-pt-xs-150 wt-pal-grid-pb-xs-150" data-selector="info-section-trigger-shipping-and-returns" data-wt-content-toggle="true" data-animate="true" data-default-open="true" aria-controls="shipping_and_returns_content_toggle">
                <span class="wt-flex-xs-auto wt-width-full wt-text-title-large wt-pal-grid-pt-xs-100 wt-pal-grid-pb-xs-100">
                <h2>
                    Shipping and returns
                </h2>
            </span>
            <span class="wt-content-toggle--btn__icon"></span>

</button>

        <div id="shipping_and_returns_content_toggle"
             class="wt-content-toggle__body anchor-pill__scroll-target"
             aria-hidden="false"
        >
            <div 
                class="wt-mb-xs-4"
            >
                <div id="shipping-and-returns-div" data-shipping-and-returns-div>
	<div class="wt-position-relative">
		<div
			class="
				wt-position-absolute
				wt-height-full
				wt-width-full
				wt-sem-bg-elevation-0
				wt-z-index-2
				wt-display-none
				shipping-spinner
			"
		>
			<div class="wt-spinner wt-spinner--01 wt-vertical-center">
				<span class="etsy-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle fill="transparent" cx="12" cy="12" r="10"/></svg></span>
				Loading
			</div>
		</div>

		<div class="wt-pal-grid-mb-xs-100" data-selector='shipping-highlights'>
    <ul class="lp-highlights--bulleted wt-block-grid-xs-1 wt-text-body-small wt-pal-grid-mt-xs-050 wt-pal-grid-pl-xs-0">
            <li class="wt-block-grid__item wt-display-flex-xs wt-align-items-flex-start">
                <div class="wt-pal-grid-ml-xs-050 wt-flex-grow-xs-1"><div data-calculate-shipping-cost class="wt-grid__item-xs-12 ">
            <span>Ships to <button type="button" data-content-toggle-uid="data-estimated-shipping-form-fields" class="wt-text-link" data-dialog="show estimated-shipping-dialog"><strong>Peru</strong></button> for <span class='currency-symbol'>USD </span><span class='currency-value'>11.99</span></span>
            
</div>

<div data-estimated-shipping-form class="wt-grid__item-xs-12 wt-validation">
    <clg-dialog id="estimated-shipping-dialog" data-estimated-shipping-dialog>
    <span slot="label" class="wt-text-heading-small">Ship to</span>
    <p class="wt-text-body-small wt-sem-text-tertiary wt-mb-xs-3">Delivery estimates and shipping costs depend on where your order is going.</p>
    <div data-submission-error class="wt-alert wt-alert--inline wt-alert--status-02 wt-mb-xs-2 wt-display-none">
        <p class="wt-text-body-01" id="estimated-shipping-error">There was a problem calculating your shipping. Please try again.</p>
    </div>
        <fieldset
            data-estimated-shipping-country
            class="wt-mt-xs-2 wt-mb-xs-2 "
        >
            <label class="wt-text-title wt-display-block wt-pal-grid-mb-xs-050" for="estimated-shipping-country">Country</label>
            <div class="wt-select">
                <select
                    aria-label="Choose country"
                    class="wt-select__element"
                    id="estimated-shipping-country"
                    name="estimated-shipping-country"
                    data-error="estimated-shipping-error"
                >
                    <optgroup label="Choose country">
                        <option label="----------" disabled="">----------</option>
                            <option value="61">Australia</option>
                            <option value="79">Canada</option>
                            <option value="103">France</option>
                            <option value="91">Germany</option>
                            <option value="112">Greece</option>
                            <option value="122">India</option>
                            <option value="123">Ireland</option>
                            <option value="128">Italy</option>
                            <option value="131">Japan</option>
                            <option value="167">New Zealand</option>
                            <option value="174">Poland</option>
                            <option value="177">Portugal</option>
                            <option value="99">Spain</option>
                            <option value="193">Sweden</option>
                            <option value="164">The Netherlands</option>
                            <option value="105">United Kingdom</option>
                            <option value="209">United States</option>
                            <option label="----------" disabled="">----------</option>
                            <option value="55">Afghanistan</option>
                            <option value="306">Åland Islands</option>
                            <option value="57">Albania</option>
                            <option value="95">Algeria</option>
                            <option value="250">American Samoa</option>
                            <option value="228">Andorra</option>
                            <option value="56">Angola</option>
                            <option value="251">Anguilla</option>
                            <option value="252">Antigua and Barbuda</option>
                            <option value="59">Argentina</option>
                            <option value="60">Armenia</option>
                            <option value="253">Aruba</option>
                            <option value="61">Australia</option>
                            <option value="62">Austria</option>
                            <option value="63">Azerbaijan</option>
                            <option value="229">Bahamas</option>
                            <option value="232">Bahrain</option>
                            <option value="68">Bangladesh</option>
                            <option value="237">Barbados</option>
                            <option value="65">Belgium</option>
                            <option value="72">Belize</option>
                            <option value="66">Benin</option>
                            <option value="225">Bermuda</option>
                            <option value="76">Bhutan</option>
                            <option value="73">Bolivia</option>
                            <option value="70">Bosnia and Herzegovina</option>
                            <option value="77">Botswana</option>
                            <option value="254">Bouvet Island</option>
                            <option value="74">Brazil</option>
                            <option value="255">British Indian Ocean Territory</option>
                            <option value="231">British Virgin Islands</option>
                            <option value="75">Brunei</option>
                            <option value="69">Bulgaria</option>
                            <option value="67">Burkina Faso</option>
                            <option value="64">Burundi</option>
                            <option value="135">Cambodia</option>
                            <option value="84">Cameroon</option>
                            <option value="79">Canada</option>
                            <option value="222">Cape Verde</option>
                            <option value="247">Cayman Islands</option>
                            <option value="78">Central African Republic</option>
                            <option value="196">Chad</option>
                            <option value="81">Chile</option>
                            <option value="82">China</option>
                            <option value="257">Christmas Island</option>
                            <option value="258">Cocos (Keeling) Islands</option>
                            <option value="86">Colombia</option>
                            <option value="259">Comoros</option>
                            <option value="85">Congo, Republic of</option>
                            <option value="260">Cook Islands</option>
                            <option value="87">Costa Rica</option>
                            <option value="118">Croatia</option>
                            <option value="338">Curaçao</option>
                            <option value="89">Cyprus</option>
                            <option value="90">Czech Republic</option>
                            <option value="93">Denmark</option>
                            <option value="92">Djibouti</option>
                            <option value="261">Dominica</option>
                            <option value="94">Dominican Republic</option>
                            <option value="96">Ecuador</option>
                            <option value="97">Egypt</option>
                            <option value="187">El Salvador</option>
                            <option value="111">Equatorial Guinea</option>
                            <option value="98">Eritrea</option>
                            <option value="100">Estonia</option>
                            <option value="101">Ethiopia</option>
                            <option value="262">Falkland Islands (Malvinas)</option>
                            <option value="241">Faroe Islands</option>
                            <option value="234">Fiji</option>
                            <option value="102">Finland</option>
                            <option value="103">France</option>
                            <option value="115">French Guiana</option>
                            <option value="263">French Polynesia</option>
                            <option value="264">French Southern Territories</option>
                            <option value="104">Gabon</option>
                            <option value="109">Gambia</option>
                            <option value="106">Georgia</option>
                            <option value="91">Germany</option>
                            <option value="107">Ghana</option>
                            <option value="226">Gibraltar</option>
                            <option value="112">Greece</option>
                            <option value="113">Greenland</option>
                            <option value="245">Grenada</option>
                            <option value="265">Guadeloupe</option>
                            <option value="266">Guam</option>
                            <option value="114">Guatemala</option>
                            <option value="305">Guernsey</option>
                            <option value="108">Guinea</option>
                            <option value="110">Guinea-Bissau</option>
                            <option value="116">Guyana</option>
                            <option value="119">Haiti</option>
                            <option value="267">Heard Island and McDonald Islands</option>
                            <option value="268">Holy See (Vatican City State)</option>
                            <option value="117">Honduras</option>
                            <option value="219">Hong Kong</option>
                            <option value="120">Hungary</option>
                            <option value="126">Iceland</option>
                            <option value="122">India</option>
                            <option value="121">Indonesia</option>
                            <option value="125">Iraq</option>
                            <option value="123">Ireland</option>
                            <option value="269">Isle of Man</option>
                            <option value="127">Israel</option>
                            <option value="128">Italy</option>
                            <option value="83">Ivory Coast</option>
                            <option value="129">Jamaica</option>
                            <option value="131">Japan</option>
                            <option value="307">Jersey</option>
                            <option value="130">Jordan</option>
                            <option value="132">Kazakhstan</option>
                            <option value="133">Kenya</option>
                            <option value="270">Kiribati</option>
                            <option value="271">Kosovo</option>
                            <option value="137">Kuwait</option>
                            <option value="134">Kyrgyzstan</option>
                            <option value="138">Laos</option>
                            <option value="146">Latvia</option>
                            <option value="139">Lebanon</option>
                            <option value="143">Lesotho</option>
                            <option value="140">Liberia</option>
                            <option value="141">Libya</option>
                            <option value="272">Liechtenstein</option>
                            <option value="144">Lithuania</option>
                            <option value="145">Luxembourg</option>
                            <option value="273">Macao</option>
                            <option value="151">Macedonia</option>
                            <option value="149">Madagascar</option>
                            <option value="158">Malawi</option>
                            <option value="159">Malaysia</option>
                            <option value="238">Maldives</option>
                            <option value="152">Mali</option>
                            <option value="227">Malta</option>
                            <option value="274">Marshall Islands</option>
                            <option value="275">Martinique</option>
                            <option value="157">Mauritania</option>
                            <option value="239">Mauritius</option>
                            <option value="276">Mayotte</option>
                            <option value="150">Mexico</option>
                            <option value="277">Micronesia, Federated States of</option>
                            <option value="148">Moldova</option>
                            <option value="278">Monaco</option>
                            <option value="154">Mongolia</option>
                            <option value="155">Montenegro</option>
                            <option value="279">Montserrat</option>
                            <option value="147">Morocco</option>
                            <option value="156">Mozambique</option>
                            <option value="153">Myanmar (Burma)</option>
                            <option value="160">Namibia</option>
                            <option value="280">Nauru</option>
                            <option value="166">Nepal</option>
                            <option value="243">Netherlands Antilles</option>
                            <option value="233">New Caledonia</option>
                            <option value="167">New Zealand</option>
                            <option value="163">Nicaragua</option>
                            <option value="161">Niger</option>
                            <option value="162">Nigeria</option>
                            <option value="281">Niue</option>
                            <option value="282">Norfolk Island</option>
                            <option value="283">Northern Mariana Islands</option>
                            <option value="165">Norway</option>
                            <option value="168">Oman</option>
                            <option value="169">Pakistan</option>
                            <option value="284">Palau</option>
                            <option value="285">Palestinian Territory, Occupied</option>
                            <option value="170">Panama</option>
                            <option value="173">Papua New Guinea</option>
                            <option value="178">Paraguay</option>
                            <option value="171" selected>Peru</option>
                            <option value="172">Philippines</option>
                            <option value="174">Poland</option>
                            <option value="177">Portugal</option>
                            <option value="175">Puerto Rico</option>
                            <option value="179">Qatar</option>
                            <option value="304">Reunion</option>
                            <option value="180">Romania</option>
                            <option value="182">Rwanda</option>
                            <option value="286">Saint Helena</option>
                            <option value="287">Saint Kitts and Nevis</option>
                            <option value="244">Saint Lucia</option>
                            <option value="288">Saint Martin (French part)</option>
                            <option value="289">Saint Pierre and Miquelon</option>
                            <option value="249">Saint Vincent and the Grenadines</option>
                            <option value="290">Samoa</option>
                            <option value="291">San Marino</option>
                            <option value="292">Sao Tome and Principe</option>
                            <option value="183">Saudi Arabia</option>
                            <option value="185">Senegal</option>
                            <option value="189">Serbia</option>
                            <option value="293">Seychelles</option>
                            <option value="186">Sierra Leone</option>
                            <option value="220">Singapore</option>
                            <option value="337">Sint Maarten (Dutch part)</option>
                            <option value="191">Slovakia</option>
                            <option value="192">Slovenia</option>
                            <option value="242">Solomon Islands</option>
                            <option value="188">Somalia</option>
                            <option value="215">South Africa</option>
                            <option value="294">South Georgia and the South Sandwich Islands</option>
                            <option value="136">South Korea</option>
                            <option value="339">South Sudan</option>
                            <option value="99">Spain</option>
                            <option value="142">Sri Lanka</option>
                            <option value="184">Sudan</option>
                            <option value="190">Suriname</option>
                            <option value="295">Svalbard and Jan Mayen</option>
                            <option value="194">Swaziland</option>
                            <option value="193">Sweden</option>
                            <option value="80">Switzerland</option>
                            <option value="204">Taiwan</option>
                            <option value="199">Tajikistan</option>
                            <option value="205">Tanzania</option>
                            <option value="198">Thailand</option>
                            <option value="164">The Netherlands</option>
                            <option value="296">Timor-Leste</option>
                            <option value="197">Togo</option>
                            <option value="297">Tokelau</option>
                            <option value="298">Tonga</option>
                            <option value="201">Trinidad</option>
                            <option value="202">Tunisia</option>
                            <option value="203">Türkiye</option>
                            <option value="200">Turkmenistan</option>
                            <option value="299">Turks and Caicos Islands</option>
                            <option value="300">Tuvalu</option>
                            <option value="206">Uganda</option>
                            <option value="207">Ukraine</option>
                            <option value="58">United Arab Emirates</option>
                            <option value="105">United Kingdom</option>
                            <option value="209">United States</option>
                            <option value="302">United States Minor Outlying Islands</option>
                            <option value="208">Uruguay</option>
                            <option value="248">U.S. Virgin Islands</option>
                            <option value="210">Uzbekistan</option>
                            <option value="221">Vanuatu</option>
                            <option value="211">Venezuela</option>
                            <option value="212">Vietnam</option>
                            <option value="224">Wallis and Futuna</option>
                            <option value="213">Western Sahara</option>
                            <option value="214">Yemen</option>
                            <option value="216">Zaire (Democratic Republic of Congo)</option>
                            <option value="217">Zambia</option>
                            <option value="218">Zimbabwe</option>
                    </optgroup>
                </select>
            </div>
        </fieldset>
        <fieldset
            data-estimated-shipping-zip-code
            class="wt-mt-xs-2 wt-mb-xs-2 wt-display-none"
        >
            <label class="wt-text-title wt-display-block wt-pal-grid-mb-xs-050 wt-label__required" for="estimated-shipping-zip-code" id="estimated-shipping-zip-code-label">
            </label>
            <input
                type="text"
                class="wt-input fs-mask"
                id="estimated-shipping-zip-code"
                maxlength="10"
                value=""
                aria-required="true"
            >
            <div class="wt-validation__message wt-validation__message--is-hidden" id="estimated-shipping-zip-code-error">
            </div>
        </fieldset>
        <fieldset
            data-estimated-shipping-submit-button
            class="wt-mt-xs-2 wt-mb-xs-2"
        >
            <button class="wt-btn wt-btn--filled wt-width-full" type="submit" id="estimated-shipping-submit-button">
                Submit
                
    <div data-clg-id="WtSpinner" class="wt-spinner wt-spinner--01" aria-live="assertive" role="alert">
        <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle fill="transparent" cx="12" cy="12" r="10"/></svg></span>
        Loading
    </div>

            </button>
        </fieldset>
    </clg-dialog>
</div></div>
            </li>
            <li class="wt-block-grid__item wt-display-flex-xs wt-align-items-flex-start">
                <div class="wt-pal-grid-ml-xs-050"><div data-shipping-estimated-delivery>
        <div>
    Estimated delivery <button type="button" class="wt-text-link wt-text-left-xs wt-text-body-small" data-dialog="show shipping-highlights-estimated-delivery-date-popover-dialog"><strong>Jan 11–Feb 12</strong></button> from United States
    <clg-dialog id="shipping-highlights-estimated-delivery-date-popover-dialog" class="lp-highlights-dialog">
        <span slot="label" class="wt-text-heading-small">Estimated delivery</span>
        <p class="wt-text-body-small">Your order should arrive by this date if you buy today. To calculate an <a href='https://help.etsy.com/hc/articles/360020601674' target='_blank'>estimated delivery date</a> you can count on, we look at things like the carrier's latest transit times, the seller's processing time and shipping history, and where the order is shipping to and from.</p>
    </clg-dialog>
</div>
</div></div>
            </li>
        
            <li class="wt-block-grid__item wt-display-flex-xs wt-align-items-flex-start">
                <div class="wt-pal-grid-ml-xs-050"><div>
    <button type="button" class="wt-text-link wt-text-left-xs wt-text-body-small" data-dialog="show shipping-highlights-returns-and-exchanges-dialog"><strong>Returns & exchanges accepted</strong></button> within 14 days
    <clg-dialog id="shipping-highlights-returns-and-exchanges-dialog" class="lp-highlights-dialog">
        <span slot="label" class="wt-text-heading-small">Returns & exchanges</span>
        <p class="wt-text-body-small">Buyers are responsible for return shipping costs. If the item is not returned in its original condition, the buyer is responsible for any loss in value.</p>
    </clg-dialog>
</div></div>
            </li>
        
    </ul>
</div>

		<div class="wt-grid wt-mb-xs-3" data-delivery-data>

			<div id="estimated-shipping"></div>








<div class="">
</div>

		</div>

		<div data-appears-component-name="listing_page_purchase_protection" data-appears-event-data='{"placement":"shipping_and_returns"}'>
<div class="wt-panel wt-pal-grid-p-xs-200 wt-pal-grid-mt-xs-300 wt-display-flex-xs wt-align-items-center wt-flex-grid-gap-xs-150 wt-text-body-small">
    <clg-spot-illustration class="wt-flex-shrink-xs-0" name="purchaseprotection" size="smallest" label="Etsy Purchase Protection"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-illustration__light" aria-hidden="true" style="mask-image: url('/assets/type/etsy-icon/clg/spot-illustrations/purchaseprotection.svg')"></span>
<span class="clg-illustration__dark" aria-hidden="true" style="mask-image: url('/assets/type/etsy-icon/clg/spot-illustrations/purchaseprotection.svg')"></span>
</template></clg-spot-illustration>
    <p>
        <strong>Etsy Purchase Protection</strong><br>
        If something goes wrong with an order, we've got your back for all eligible purchases.
        <a class="wt-text-link" href="https://www.etsy.com/etsy-purchase-protection?ref=listing" target="_blank">View program terms</a>
    </p>
</div>
</div>

		<div data-appears-component-name="impact_message" data-appears-event-data='{"impact_name":"lp_impact_narrative_banner_carbon","impact_themes":["carbon"],"impact_audiences":["buyers"]}'>
<div class="wt-panel wt-pal-grid-p-xs-200 wt-pal-grid-mt-xs-300 wt-display-flex-xs wt-align-items-center wt-flex-grid-gap-xs-150 wt-text-body-small">
    <clg-spot-illustration class="wt-flex-shrink-xs-0" name="growth" size="smallest" label="Climate solutions"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-illustration__light" aria-hidden="true" style="mask-image: url('/assets/type/etsy-icon/clg/spot-illustrations/growth.svg')"></span>
<span class="clg-illustration__dark" aria-hidden="true" style="mask-image: url('/assets/type/etsy-icon/clg/spot-illustrations/growth.svg')"></span>
</template></clg-spot-illustration>
    <p>
        <strong>Etsy invests in climate solutions</strong> like electric trucks and carbon offsets for every delivery.
        <a class="wt-text-link" href="https://www.etsy.com/climateimpact?ref=listing" target="_blank">View more</a>
    </p>
</div>
</div>

			<div class="wt-pal-grid-mt-xs-300"><div data-selector="gift-teaser-ingress-root">
    
        <div data-appears-component-name="gift_teaser_ingress" data-appears-event-data='{"listing_id":4570646531}'>
<div data-selector="gift-teaser-ingress">
    <button type="button" class="gift-teaser-ingress__banner wt-display-flex-xs wt-align-items-center wt-flex-grid-gap-xs-150 wt-b-xs wt-sem-border-radius-card wt-pal-grid-pt-xs-150 wt-pal-grid-pb-xs-150 wt-pal-grid-pl-xs-200 wt-pal-grid-pr-xs-200 wt-sem-text-primary" data-selector="gift-teaser-ingress-trigger" data-dialog="show gift_teaser_ingress_dialog">
        <clg-icon name="gift" size="smaller" class="wt-flex-shrink-xs-0" aria-hidden="true"><template shadowrootmode="open"><style>:host{box-sizing:border-box}:host *,:host ::after,:host ::before{box-sizing:inherit}:host([hidden]:not([hidden=until-found])),[hidden]:not([hidden=until-found]){display:none!important}svg{display:block;fill:var(--clg-icon-fill-color,currentColor);height:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));width:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));aspect-ratio:1/1}</style><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M16.6 2A3.4 3.4 0 0 1 20 5.4V5.5C20 6.48 19.597 7.365 18.948 8H21.5A.5.5 0 0 1 22 8.5V20A2 2 0 0 1 20 22H13.5V9H10.5V22H4A2 2 0 0 1 2 20V8.5A.5.5 0 0 1 2.5 8H5.052A3.5 3.5 0 0 1 4 5.5V5.4A3.4 3.4 0 0 1 7.4 2 4.2 4.2 0 0 1 10.76 3.68L12 5.333 13.24 3.68A4.2 4.2 0 0 1 16.6 2M7.562 5A1 1 0 0 0 7.562 7H10.586L9.146 5.56A1.9 1.9 0 0 0 7.795 5zM16.205 5A1.9 1.9 0 0 0 14.855 5.56L13.415 7H16.438A1 1 0 0 0 16.439 5z"/></svg></div>
</template></clg-icon>
        <span class="wt-text-body-small"><b>Send a gift teaser</b> to tell them it's on the way</span>
        <clg-icon name="rightarrow" size="smaller" class="wt-flex-shrink-xs-0 wt-pal-grid-ml-xs-auto" aria-hidden="true"><template shadowrootmode="open"><style>:host{box-sizing:border-box}:host *,:host ::after,:host ::before{box-sizing:inherit}:host([hidden]:not([hidden=until-found])),[hidden]:not([hidden=until-found]){display:none!important}svg{display:block;fill:var(--clg-icon-fill-color,currentColor);height:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));width:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));aspect-ratio:1/1}</style><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.587 5.285A.5.5 0 0 0 13.88 5.285L13.772 5.393A.5.5 0 0 0 13.668 5.95L15.85 10.857 4.067 10.072A1 1 0 0 0 3 11.07V12.932A1 1 0 0 0 4.067 13.93L15.85 13.143 13.67 18.05A.5.5 0 0 0 13.772 18.607L13.882 18.717A.5.5 0 0 0 14.59 18.718L20.734 12.572A.75.75 0 0 0 20.953 12.041V11.96A.75.75 0 0 0 20.733 11.432z"/></svg></div>
</template></clg-icon>
    </button>

    <clg-dialog id="gift_teaser_ingress_dialog" class="gift-teaser-ingress__dialog" label="Gift teaser example">
        <div class="wt-display-flex-xs wt-flex-direction-column-xs wt-flex-grid-gap-xs-200">
            <p class="wt-text-body wt-sem-text-primary">
                <span class="wt-text-title">Mark your order as a gift in cart.</span>
                After placing the order, customize your gift teaser. We'll email the recipient your message, shipping details, and optional preview image.
            </p>

            <div class="wt-position-relative wt-overflow-hidden wt-sem-border-radius-card">
                <video class="gift-teaser-ingress__video" width="600" height="500" data-selector="gift-teaser-ingress-video" muted loop playsinline preload="none" poster="https://i.etsystatic.com/site-assets/gift-recipient-access/Banner+Images/video/gt_video_first_frame_en-US.jpg" aria-label="Once you mark your order as a gift, include a gift message and include a gift teaser and a sneak peek of the item! Your gift recipient can open the gift teaser with your gift message and can reveal what you got them.">
                    <source data-src="https://i.etsystatic.com/site-assets/gift-recipient-access/Banner+Images/video/gt_video_en-US.webm" type="video/webm">
                    <source data-src="https://i.etsystatic.com/site-assets/gift-recipient-access/Banner+Images/video/gt_video_en-US.mov" type="video/quicktime">
                </video>
                <clg-icon-button class="gift-teaser-ingress__video-toggle wt-position-absolute" variant="on-image" size="small" label="Play Video" data-selector="gift-teaser-ingress-video-toggle" data-play-label="Play Video" data-pause-label="Pause Video"><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/>
<button class="clg-icon-button" data-button-root type="button"
    
    aria-label="Play Video" x-on:pointerup="RELEASE">
    <slot></slot>

</button>
</template>
                    <clg-icon name="play" aria-hidden="true"><template shadowrootmode="open"><style>:host{box-sizing:border-box}:host *,:host ::after,:host ::before{box-sizing:inherit}:host([hidden]:not([hidden=until-found])),[hidden]:not([hidden=until-found]){display:none!important}svg{display:block;fill:var(--clg-icon-fill-color,currentColor);height:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));width:var(--clg-icon-size,var(--clg-dimension-sem-icon-core-base,24px));aspect-ratio:1/1}</style><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.875 11.35A.75.75 0 0 1 21.875 12.65L7.625 20.876A.75.75 0 0 1 6.5 20.227V3.773A.75.75 0 0 1 7.625 3.123z"/></svg></div>
</template></clg-icon>
                </clg-icon-button>
            </div>
        </div>
    </clg-dialog>
</div>
</div>
</div></div>
	</div>
</div>
            </div>
        </div>
    </div>
</div>
</div>
</div>
</div></div>
</div>
        <div data-appears-component-name="legal_and_regulatory">
<div id="legal_and_regulatory">
    <div class="wt-content-toggle anchor-pill__content-toggle lp-cs-section-toggle" data-selector="info-section-content-toggle">
<button data-clg-id="WtButton" class="wt-btn wt-btn--transparent wt-content-toggle--btn wt-content-toggle--with-icon wt-width-full wt-content-toggle--flush lp-cs-section-btn wt-pal-grid-pt-xs-150 wt-pal-grid-pb-xs-150" data-selector="info-section-trigger-legal-and-regulatory" data-wt-content-toggle="true" data-animate="true" aria-controls="legal_and_regulatory_content_toggle">
                <span class="wt-flex-xs-auto wt-width-full wt-text-title-large wt-pal-grid-pt-xs-100 wt-pal-grid-pb-xs-100">
                <h2>
                    Legal and regulatory
                </h2>
            </span>
            <span class="wt-content-toggle--btn__icon"></span>

</button>

        <div id="legal_and_regulatory_content_toggle"
             class="wt-content-toggle__body anchor-pill__scroll-target"
             aria-hidden="true"
        >
            <div 
                class="wt-mb-xs-4"
            >
                <div class="lp-legal-and-regulatory-section">
    <div>
    <h3 class="wt-text-title-small wt-sem-text-primary wt-pal-grid-pb-xs-100">Production partners</h3>
    <span id="production-partners-content-toggle">
        <div data-clg-id="WtInlineToggle" class="wt-content-toggle--truncated-inline-multi">
            <div class="wt-content-toggle__trigger-wrapper">
                <button type="button" class="wt-content-toggle--btn wt-btn wt-btn--small wt-btn--transparent wt-content-toggle--flush"
                    data-wt-content-toggle
                    data-one-way="false"
                    data-inline="multi"
                    data-read-more-label-closed="View all"
                    data-read-more-label-open="Hide"
                    data-read-more="true"
                    aria-controls="production-partners-content"
                    aria-expanded="false">
                    <span>View all</span>
                </button>
            </div>
            <p id="production-partners-content" class="wt-text-body-small wt-text-truncate--multi-line" aria-hidden="true" tabindex="-1">
                FoggySnailStudio makes this item with help from Monster, Miami Gardens, FL
            </p>
        </div>
    </span>
</div>
    
    
    
    
    
    
</div>
            </div>
        </div>
    </div>
</div>
</div>
        
    </div>
</div>

                        <div class="listing-info wider-review-col wt-order-xs-6">
	<div
		class="
			wt-flex-lg-5
			wt-align-items-flex-start
			wt-max-width-full
			wt-pl-md-4
			wt-pr-md-4
			wt-pr-lg-0
			wt-pl-lg-5
			wt-pl-xs-2
			wt-pr-xs-2
		"
	>
		<div class="wt-mb-xs-3">
			<div class="wt-mb-xs-6 wt-mb-lg-9"><div data-appears-component-name="listing_page_reviews_container_top" data-appears-event-data='{"transaction_ids":[5340007650,5321651155,5324572130,5332438349],"reviews_with_text":4,"reviews_older_than_three_months":0,"reviews_under_three_stars":0,"fired_on_plus_more":false,"tab_fetched":"same_listing_reviews","listing_rating_count":8,"shop_rating_count":174,"shown_videos_count":0,"page":"listing","listing_id":4570646531,"page_number":1,"sort_option":"Relevancy","is_mobile_or_tablet":false,"is_reviews_untabbed":false,"is_initial_load":true,"tag_filters":[],"rating_filter":null,"is_elp":false,"is_d2p":false}' data-offset="0.01" class='wt-max-width-full wt-width-full'>
<div data-appears-component-name="listing_page_reviews" data-appears-event-data='{"transaction_ids":[5340007650,5321651155,5324572130,5332438349],"reviews_with_text":4,"reviews_older_than_three_months":0,"reviews_under_three_stars":0,"fired_on_plus_more":false,"tab_fetched":"same_listing_reviews","listing_rating_count":8,"shop_rating_count":174,"shown_videos_count":0,"page":"listing","listing_id":4570646531,"page_number":1,"sort_option":"Relevancy","is_mobile_or_tablet":false,"is_reviews_untabbed":false,"is_initial_load":true,"tag_filters":[],"rating_filter":null,"is_elp":false,"is_d2p":false}' data-dwell-component-name="listing_page_reviews">
<div>
		<div
			id="reviews"
			class="
				anchor-pill__scroll-target
				wt-align-items-flex-start
				
			"
			data-reviews-container
			data-sticky-nav-section="reviews"
		>
			<div data-appears-component-name="reviews_header">
<div class="reviews-header">
    <h2 class="wt-text-title-large wt-mt-xs-2 wt-mt-lg-0 wt-pal-grid-mb-xs-200" data-reviews-section-heading>Reviews for this item</h2>
        <div class="wt-pal-grid-mb-xs-200"></div>
    <div class="reviews-header-ratings wt-display-flex-xs wt-pal-grid-pb-xs-200 wt-pal-grid-mb-xs-200 wt-flex-wrap">
        <div class="reviews-rating wt-display-flex-xs wt-flex-direction-row-xs wt-align-items-center wt-flex-shrink-xs-0">
            <div class="wt-display-flex-xs wt-align-items-center">
                    <p>
                        <span class="reviews-rating">4.9</span>
                    </p>
                    <span class="wt-icon wt-icon--larger-xs wt-fill-beeswax wt-pal-grid-ml-xs-050 wt-pal-grid-mr-xs-050"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span>
            </div>
            <div>
                <p class="wt-text-title-small wt-sem-text-primary wt-pal-grid-mb-xs-050">
                    <span class="wt-tooltip wt-tooltip--bottom-right rating-calculation-tooltip" id="item-triage-tooltip" data-tooltip-context="item_triage" data-rating-calculation-tooltip>
    <button class="wt-tooltip__trigger wt-tooltip__trigger--underline wt-sem-text-primary" aria-label="Rating information" aria-describedby="item-triage-tooltip-panel">
        Item average
    </button>
    <span id="item-triage-tooltip-panel" role="tooltip" >
        We calculate this number using a recency-weighted average of all ratings, with a rating's value decreasing by half each year to best reflect the current experience.
    </span>
</span>
                </p>
                <p class="wt-text-body-smaller wt-sem-text-tertiary">
                    (8 reviews)
                </p>
            </div>
        </div>
        <div class="reviews-header-subratings wt-display-flex-xs">
            <div class="reviews-subrating wt-display-flex-xs wt-align-items-center reviews-subrating--sm-grid">
                <span class="rating-score rating-score--large fill-5 wt-flex-shrink-xs-0">
                    <span class="rating-value wt-text-title-small">4.9</span>
                </span>
                <span class="rating-label wt-text-body-smaller">Item quality</span>
            </div>
            <div class="reviews-subrating wt-display-flex-xs wt-align-items-center reviews-subrating--sm-grid">
                <span class="rating-score rating-score--large fill-5 wt-flex-shrink-xs-0">
                    <span class="rating-value wt-text-title-small">5.0</span>
                </span>
                <span class="rating-label wt-text-body-smaller">Shipping</span>
            </div>
            <div class="reviews-subrating wt-display-flex-xs wt-align-items-center reviews-subrating--sm-grid">
                <span class="rating-score rating-score--large fill-5 wt-flex-shrink-xs-0">
                    <span class="rating-value wt-text-title-small">5.0</span>
                </span>
                <span class="rating-label wt-text-body-smaller">Customer service</span>
            </div>
            <div class="reviews-recommends wt-display-flex-xs wt-align-items-center reviews-subrating--sm-grid">
                <span class="rating-score rating-score--large wt-flex-shrink-xs-0" style="--fill: 100%;">
                    <span class="rating-value wt-text-title-small">
                        100%
                    </span>
                </span>
                <span class="rating-label wt-text-body-smaller">Buyers recommend</span>
            </div>
        </div>
    </div>
</div>
</div>

				<div data-reviews>
					<div class="wt-mb-xs-3">
							<div
								class="
									wt-display-flex-xs
									wt-justify-content-flex-start
									wt-pal-grid-pt-xs-150
									wt-pal-grid-pb-xs-150
									wt-pal-grid-pt-md-300
									wt-pal-grid-pb-md-300
								"
							>
								<div class="wt-display-flex-xs wt-justify-content-flex-start wt-align-items-center wt-pal-grid-mr-xs-100">
    <div data-clg-id="WtMenu" class="wt-menu " data-wt-menu id="sort-reviews-menu" data-hide-trigger-on-open="false" data-animate-in="true" data-close-on-select="true" data-contain-focus="false" data-open-direction-vert="bottom" data-open-direction-horiz="left" data-open-direction-force="false" data-menu-type="option">
            <button data-clg-id="WtMenuTrigger" type="button" class="wt-menu__trigger wt-btn wt-btn--outline wt-btn--small wt-chip wt-chip--smaller" aria-haspopup="true" aria-expanded="false" data-wt-menu-trigger >
        <span class="wt-menu__trigger__label">Suggested</span>
        <span class="wt-icon wt-menu__trigger__caret"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.116 9.414A.884.884 0 0 1 16.741 10.923L12.663 15A.937.937 0 0 1 11.337 15.001L7.26 10.923A.884.884 0 0 1 7.884 9.413z"/></svg></span>
</button>

<div data-clg-id="WtMenuBody" role="menu" class="wt-menu__body " data-wt-menu-body >
                <button data-clg-id="WtMenuItem" type="button" role="menuitemradio" class="wt-menu__item wt-is-selected reviews-sort-by-item" tabindex="-1" data-sort-option="Relevancy" aria-checked="true">
     Suggested 
</button>

            <button data-clg-id="WtMenuItem" type="button" role="menuitemradio" class="wt-menu__item reviews-sort-by-item" tabindex="-1" data-sort-option="Recency" aria-checked="false">
     Most recent 
</button>

            <button data-clg-id="WtMenuItem" type="button" role="menuitemradio" class="wt-menu__item reviews-sort-by-item" tabindex="-1" data-sort-option="Highest" aria-checked="false">
     Highest Rating 
</button>

            <button data-clg-id="WtMenuItem" type="button" role="menuitemradio" class="wt-menu__item reviews-sort-by-item" tabindex="-1" data-sort-option="Lowest" aria-checked="false">
     Lowest Rating 
</button>


</div>
</div>
</div>
								<div class="wt-max-width-full"><div data-appears-component-name="reviews_categorical_tags" data-appears-event-data='{"listing_id":4570646531,"tags":[{"tag":"Shipping \u0026 Packaging","frequency":4},{"tag":"Appearance","frequency":2},{"tag":"Description accuracy","frequency":1},{"tag":"Quality","frequency":1},{"tag":"Sizing \u0026 Fit","frequency":1}],"num_tags":5}'>
<div data-reviews-categorical-tags data-listing-id="4570646531" class="wt-position-relative tag-scroller">
    <div data-reviews-categorical-tags-container class="categorical_tags wt-pal-grid-pl-xs-100 wt-pal-grid-pr-xs-150 wt-pal-grid-mr-xs-100 wt-z-index-1 wt-overflow-x-auto">
<div data-clg-id="WtChipGroup" class="wt-chip-group wt-display-flex-xs wt-flex-nowrap" role="group" aria-labelledby="efa72d48-3ece-48ce-9d5d-2de2f391a5da">
  <span class="wt-screen-reader-only" id="efa72d48-3ece-48ce-9d5d-2de2f391a5da">Filter by category</span>
  <div class="wt-chip-group__container wt-display-flex-xs wt-flex-nowrap">
    <button 
  data-clg-id="WtSelectableChip"
  type="button"
  class="wt-btn wt-chip wt-flex-shrink-xs-0 wt-chip--small wt-flex-shrink-xs-0 wt-flex-shrink-xs-0"
  data-tag="Shipping &amp; Packaging" data-tag-type="Categorical" data-tag-name="Shipping &amp; Packaging" data-tag-frequency="4" data-tag-position="0"
  aria-label="Shipping & Packaging"
  aria-pressed="false"
  
  >
    
                      Shipping & Packaging (4)

</button>
<button 
  data-clg-id="WtSelectableChip"
  type="button"
  class="wt-btn wt-chip wt-flex-shrink-xs-0 wt-chip--small wt-flex-shrink-xs-0 wt-flex-shrink-xs-0"
  data-tag="Appearance" data-tag-type="Categorical" data-tag-name="Appearance" data-tag-frequency="2" data-tag-position="1"
  aria-label="Appearance"
  aria-pressed="false"
  
  >
    
                      Appearance (2)

</button>
<button 
  data-clg-id="WtSelectableChip"
  type="button"
  class="wt-btn wt-chip wt-flex-shrink-xs-0 wt-chip--small wt-flex-shrink-xs-0 wt-flex-shrink-xs-0"
  data-tag="Description accuracy" data-tag-type="Categorical" data-tag-name="Description accuracy" data-tag-frequency="1" data-tag-position="2"
  aria-label="Description accuracy"
  aria-pressed="false"
  
  >
    
                      Description accuracy (1)

</button>
<button 
  data-clg-id="WtSelectableChip"
  type="button"
  class="wt-btn wt-chip wt-flex-shrink-xs-0 wt-chip--small wt-flex-shrink-xs-0 wt-flex-shrink-xs-0"
  data-tag="Quality" data-tag-type="Categorical" data-tag-name="Quality" data-tag-frequency="1" data-tag-position="3"
  aria-label="Quality"
  aria-pressed="false"
  
  >
    
                      Quality (1)

</button>
<button 
  data-clg-id="WtSelectableChip"
  type="button"
  class="wt-btn wt-chip wt-flex-shrink-xs-0 wt-chip--small wt-flex-shrink-xs-0 wt-flex-shrink-xs-0"
  data-tag="Sizing &amp; Fit" data-tag-type="Categorical" data-tag-name="Sizing &amp; Fit" data-tag-frequency="1" data-tag-position="4"
  aria-label="Sizing & Fit"
  aria-pressed="false"
  
  >
    
                      Sizing & Fit (1)

</button>

  </div>
</div>    </div>
<button data-clg-id="WtButton" class="wt-btn wt-btn--transparent wt-btn--icon wt-btn--small cat_tags_prev wt-position-absolute wt-position-left wt-z-index-2 wt-pal-grid-p-xs-0 wt-hide-xs" aria-label="Scroll previous" data-reviews-categorical-tags-previous="">
                <span class="wt-icon wt-icon--smaller-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.822 3.867A.5.5 0 0 1 15.529 3.867L16.283 4.621A.5.5 0 0 1 16.328 5.274L11.286 11.998 16.328 18.722A.5.5 0 0 1 16.283 19.376L15.528 20.13A.5.5 0 0 1 14.821 20.13L7.22 12.529A.75.75 0 0 1 7.22 11.47z"/></svg></span>

</button>
<button data-clg-id="WtButton" class="wt-btn wt-btn--transparent wt-btn--icon wt-btn--small cat_tags_next wt-position-absolute wt-position-right wt-z-index-2 wt-pal-grid-p-xs-0" aria-label="Scroll next" data-reviews-categorical-tags-next="">
                <span class="wt-icon wt-icon--smaller-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>

</button>
</div>
</div></div>
							</div>
					</div>

					<div class="wt-grid wt-grid--block wt-mb-xs-2 wt-mb-lg-6"><div class="wt-grid__item-xs-12 review-card" data-review-region="5340007650" tabindex="-1">
    <div class="wt-bb-xs wt-pt-xs-2 wt-pt-md-1 wt-pb-xs-2">
        <div class="min-width-0" id="review-text-width-0">
            <div class="wt-max-width-full">
                <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-justify-content-space-between wt-flex-wrap wt-mb-xs-2 wt-mb-md-0">
                    <div class="wt-mb-xs-1">
                        <span class="wt-display-inline-block wt-mr-xs-1" data-stars-svg-container>
    <input type="hidden" name="initial-rating" value="5" />
    <input type="hidden" name="rating" value="5" />
    <span class="wt-screen-reader-only">5 out of 5 stars</span>

    <span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="4"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span></span>
        <span class="wt-text-title wt-nudge-l-3 wt-nudge-t-1">
            5
        </span>
</span>
                        <span data-clg-id="WtBadge" class="wt-badge wt-badge--default wt-badge--small wt-badge--border">
        This item

</span>
                    </div>
                    <div class="wt-hide-xs wt-show-md wt-mb-xs-1">
                        <div class="wt-display-flex-xs wt-align-items-center">
        <span class="wt-icon wt-icon--smaller-xs wt-mr-xs-1 wt-flex-shrink-xs-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#EEE1FF"/>
  <path d="M11.468 6l-6.385.076L4.5 8.711l.114 5.41.583 3.75 4.89.418 3.7.38 2.305-.735L19.5 7.216l-.481-.988L11.468 6z" fill="#122868"/>
</svg></span>
    <p class="wt-text-body-small">
            <a
            href="/people/b6sbgmjl?ref=l_review"
            rel="nofollow"
            aria-label="Reviewer Anne"
            class="wt-text-link-no-underline wt-text-title-small fs-mask"
            data-review-username
            data-transaction-id="5340007650"
            >
        Anne</a>
        <span class="wt-bl-xs wt-mr-xs-1 wt-ml-xs-1 wt-nudge-t-1 wt-nudge-r-1"></span>
        Dec 20, 2026
    </p>
</div>
                    </div>
                </div>

                <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-justify-content-space-between wt-align-items-flex-start">
                    <div class="wt-text-body">
                        <div class="max-height-review max-height-text-container is-long">
    <div data-review-text-toggle-wrapper>
<div data-clg-id="WtInlineToggle" class="wt-content-toggle--truncated-inline-multi wt-break-word wt-text-body">
    <div class="wt-content-toggle__trigger-wrapper">
        <button
                type="button"
                class="wt-content-toggle--ellipsis-btn"
                data-one-way="false"
                data-wt-content-toggle
                data-inline="multi"
                aria-controls="review-preview-toggle-01798149356"
        >
            <span class="etsy-icon wt-icon--base-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.25 12A2.25 2.25 0 1 1 2.75 12 2.25 2.25 0 0 1 7.25 12M14.25 12A2.25 2.25 0 1 1 9.75 12 2.25 2.25 0 0 1 14.25 12M21.25 12A2.25 2.25 0 1 1 16.75 12 2.25 2.25 0 0 1 21.25 12"/></svg></span>
            <span class="wt-screen-reader-only">Listing review by Anne</span>
        </button>
    </div>

    <p id="review-preview-toggle-01798149356" class="wt-text-truncate--multi-line wt-break-word wt-text-body" >
                    great t-shirt for woodworking person 

    </p>
</div>
    </div>
</div>
                    </div>
                </div>
                <div class="wt-show-xs wt-hide-md wt-mt-xs-3 wt-mb-xs-1">
                    <div class="wt-display-flex-xs wt-align-items-center">
        <span class="wt-icon wt-icon--smaller-xs wt-mr-xs-1 wt-flex-shrink-xs-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#EEE1FF"/>
  <path d="M11.468 6l-6.385.076L4.5 8.711l.114 5.41.583 3.75 4.89.418 3.7.38 2.305-.735L19.5 7.216l-.481-.988L11.468 6z" fill="#122868"/>
</svg></span>
    <p class="wt-text-body-small">
            <a
            href="/people/b6sbgmjl?ref=l_review"
            rel="nofollow"
            aria-label="Reviewer Anne"
            class="wt-text-link-no-underline wt-text-title-small fs-mask"
            data-review-username
            data-transaction-id="5340007650"
            >
        Anne</a>
        <span class="wt-bl-xs wt-mr-xs-1 wt-ml-xs-1 wt-nudge-t-1 wt-nudge-r-1"></span>
        Dec 20, 2026
    </p>
</div>
                </div>

            </div>

            


        </div>
    </div>
</div><div class="wt-grid__item-xs-12 review-card" data-review-region="5321651155" tabindex="-1">
    <div class="wt-bb-xs wt-pt-xs-2 wt-pt-md-1 wt-pb-xs-2">
        <div class="min-width-0" id="review-text-width-1">
            <div class="wt-max-width-full">
                <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-justify-content-space-between wt-flex-wrap wt-mb-xs-2 wt-mb-md-0">
                    <div class="wt-mb-xs-1">
                        <span class="wt-display-inline-block wt-mr-xs-1" data-stars-svg-container>
    <input type="hidden" name="initial-rating" value="4" />
    <input type="hidden" name="rating" value="4" />
    <span class="wt-screen-reader-only">4 out of 5 stars</span>

    <span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="4"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.083 2.133C11.43 1.327 12.57 1.327 12.918 2.133L15.245 7.535 21.1 8.078C21.974 8.159 22.327 9.246 21.67 9.825L17.249 13.706 18.545 19.444C18.736 20.299 17.81 20.97 17.057 20.523L12 17.52 9.998 18.707V18.708L6.945 20.523 6.8 20.594C6.078 20.886 5.277 20.246 5.458 19.444L5.689 18.415H5.688L6.75 13.705 3.122 10.52V10.517L2.332 9.825C1.674 9.245 2.027 8.159 2.9 8.078L8.755 7.535 10.665 3.099V3.098zM10.123 9.416 5.395 9.854 8.961 12.988 7.918 17.618 12 15.195 16.08 17.617 15.039 12.988 18.603 9.855 13.876 9.416 12 5.057z"/></svg></span></span>
        <span class="wt-text-title wt-nudge-l-3 wt-nudge-t-1">
            4
        </span>
</span>
                        <span data-clg-id="WtBadge" class="wt-badge wt-badge--default wt-badge--small wt-badge--border">
        This item

</span>
                    </div>
                    <div class="wt-hide-xs wt-show-md wt-mb-xs-1">
                        <div class="wt-display-flex-xs wt-align-items-center">
        <span class="wt-icon wt-icon--smaller-xs wt-mr-xs-1 wt-flex-shrink-xs-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#EEE1FF"/>
  <path d="M11.468 6l-6.385.076L4.5 8.711l.114 5.41.583 3.75 4.89.418 3.7.38 2.305-.735L19.5 7.216l-.481-.988L11.468 6z" fill="#122868"/>
</svg></span>
    <p class="wt-text-body-small">
            <a
            href="/people/aegglest6?ref=l_review"
            rel="nofollow"
            aria-label="Reviewer Etsy buyer"
            class="wt-text-link-no-underline wt-text-title-small fs-mask"
            data-review-username
            data-transaction-id="5321651155"
            >
        Etsy buyer</a>
        <span class="wt-bl-xs wt-mr-xs-1 wt-ml-xs-1 wt-nudge-t-1 wt-nudge-r-1"></span>
        Dec 19, 2026
    </p>
</div>
                    </div>
                </div>

                <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-justify-content-space-between wt-align-items-flex-start">
                    <div class="wt-text-body">
                        <div class="max-height-review max-height-text-container is-long">
    <div data-review-text-toggle-wrapper>
<div data-clg-id="WtInlineToggle" class="wt-content-toggle--truncated-inline-multi wt-break-word wt-text-body">
    <div class="wt-content-toggle__trigger-wrapper">
        <button
                type="button"
                class="wt-content-toggle--ellipsis-btn"
                data-one-way="false"
                data-wt-content-toggle
                data-inline="multi"
                aria-controls="review-preview-toggle-11798149356"
        >
            <span class="etsy-icon wt-icon--base-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.25 12A2.25 2.25 0 1 1 2.75 12 2.25 2.25 0 0 1 7.25 12M14.25 12A2.25 2.25 0 1 1 9.75 12 2.25 2.25 0 0 1 14.25 12M21.25 12A2.25 2.25 0 1 1 16.75 12 2.25 2.25 0 0 1 21.25 12"/></svg></span>
            <span class="wt-screen-reader-only">Listing review by aegglest6</span>
        </button>
    </div>

    <p id="review-preview-toggle-11798149356" class="wt-text-truncate--multi-line wt-break-word wt-text-body" >
                    Arrived as ordered. Looking forward to seeing how my husband likes it. 

    </p>
</div>
    </div>
</div>
                    </div>
                </div>
                <div class="wt-show-xs wt-hide-md wt-mt-xs-3 wt-mb-xs-1">
                    <div class="wt-display-flex-xs wt-align-items-center">
        <span class="wt-icon wt-icon--smaller-xs wt-mr-xs-1 wt-flex-shrink-xs-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#EEE1FF"/>
  <path d="M11.468 6l-6.385.076L4.5 8.711l.114 5.41.583 3.75 4.89.418 3.7.38 2.305-.735L19.5 7.216l-.481-.988L11.468 6z" fill="#122868"/>
</svg></span>
    <p class="wt-text-body-small">
            <a
            href="/people/aegglest6?ref=l_review"
            rel="nofollow"
            aria-label="Reviewer Etsy buyer"
            class="wt-text-link-no-underline wt-text-title-small fs-mask"
            data-review-username
            data-transaction-id="5321651155"
            >
        Etsy buyer</a>
        <span class="wt-bl-xs wt-mr-xs-1 wt-ml-xs-1 wt-nudge-t-1 wt-nudge-r-1"></span>
        Dec 19, 2026
    </p>
</div>
                </div>

            </div>

            


        </div>
    </div>
</div><div class="wt-grid__item-xs-12 review-card" data-review-region="5324572130" tabindex="-1">
    <div class="wt-bb-xs wt-pt-xs-2 wt-pt-md-1 wt-pb-xs-2">
        <div class="min-width-0" id="review-text-width-2">
            <div class="wt-max-width-full">
                <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-justify-content-space-between wt-flex-wrap wt-mb-xs-2 wt-mb-md-0">
                    <div class="wt-mb-xs-1">
                        <span class="wt-display-inline-block wt-mr-xs-1" data-stars-svg-container>
    <input type="hidden" name="initial-rating" value="5" />
    <input type="hidden" name="rating" value="5" />
    <span class="wt-screen-reader-only">5 out of 5 stars</span>

    <span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="4"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span></span>
        <span class="wt-text-title wt-nudge-l-3 wt-nudge-t-1">
            5
        </span>
</span>
                        <span data-clg-id="WtBadge" class="wt-badge wt-badge--default wt-badge--small wt-badge--border">
        This item

</span>
                    </div>
                    <div class="wt-hide-xs wt-show-md wt-mb-xs-1">
                        <div class="wt-display-flex-xs wt-align-items-center">
        <span class="wt-icon wt-icon--smaller-xs wt-mr-xs-1 wt-flex-shrink-xs-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#FFE0C3"/>
  <path d="M18.863 8.412c-3.8-1.6-7.713-2.9-11.713-3.912a133.96 133.96 0 00-2.4 9.887l7.025 5.113s6.1-3.063 7.237-3.813c.788-.524-.15-7.274-.15-7.274z" fill="#095E31"/>
</svg></span>
    <p class="wt-text-body-small">
            <a
            href="/people/qpj5cnrolx1w65l5?ref=l_review"
            rel="nofollow"
            aria-label="Reviewer Kim"
            class="wt-text-link-no-underline wt-text-title-small fs-mask"
            data-review-username
            data-transaction-id="5324572130"
            >
        Kim</a>
        <span class="wt-bl-xs wt-mr-xs-1 wt-ml-xs-1 wt-nudge-t-1 wt-nudge-r-1"></span>
        Dec 14, 2026
    </p>
</div>
                    </div>
                </div>

                <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-justify-content-space-between wt-align-items-flex-start">
                    <div class="wt-text-body">
                        <div class="max-height-review max-height-text-container is-long">
    <div data-review-text-toggle-wrapper>
<div data-clg-id="WtInlineToggle" class="wt-content-toggle--truncated-inline-multi wt-break-word wt-text-body">
    <div class="wt-content-toggle__trigger-wrapper">
        <button
                type="button"
                class="wt-content-toggle--ellipsis-btn"
                data-one-way="false"
                data-wt-content-toggle
                data-inline="multi"
                aria-controls="review-preview-toggle-21798149356"
        >
            <span class="etsy-icon wt-icon--base-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.25 12A2.25 2.25 0 1 1 2.75 12 2.25 2.25 0 0 1 7.25 12M14.25 12A2.25 2.25 0 1 1 9.75 12 2.25 2.25 0 0 1 14.25 12M21.25 12A2.25 2.25 0 1 1 16.75 12 2.25 2.25 0 0 1 21.25 12"/></svg></span>
            <span class="wt-screen-reader-only">Listing review by Kim McDonald</span>
        </button>
    </div>

    <p id="review-preview-toggle-21798149356" class="wt-text-truncate--multi-line wt-break-word wt-text-body" >
                    This item was sent to my granddaughter for Christmas. I know she will love it. We appreciate the fast delivery and arrival by Christmas 🎄 🙌 

    </p>
</div>
    </div>
</div>
                    </div>
                </div>
                <div class="wt-show-xs wt-hide-md wt-mt-xs-3 wt-mb-xs-1">
                    <div class="wt-display-flex-xs wt-align-items-center">
        <span class="wt-icon wt-icon--smaller-xs wt-mr-xs-1 wt-flex-shrink-xs-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#FFE0C3"/>
  <path d="M18.863 8.412c-3.8-1.6-7.713-2.9-11.713-3.912a133.96 133.96 0 00-2.4 9.887l7.025 5.113s6.1-3.063 7.237-3.813c.788-.524-.15-7.274-.15-7.274z" fill="#095E31"/>
</svg></span>
    <p class="wt-text-body-small">
            <a
            href="/people/qpj5cnrolx1w65l5?ref=l_review"
            rel="nofollow"
            aria-label="Reviewer Kim"
            class="wt-text-link-no-underline wt-text-title-small fs-mask"
            data-review-username
            data-transaction-id="5324572130"
            >
        Kim</a>
        <span class="wt-bl-xs wt-mr-xs-1 wt-ml-xs-1 wt-nudge-t-1 wt-nudge-r-1"></span>
        Dec 14, 2026
    </p>
</div>
                </div>

            </div>

            


        </div>
    </div>
</div><div class="wt-grid__item-xs-12 review-card" data-review-region="5332438349" tabindex="-1">
    <div class=" wt-pt-xs-2 wt-pt-md-1 wt-pb-xs-2">
        <div class="min-width-0" id="review-text-width-3">
            <div class="wt-max-width-full">
                <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-justify-content-space-between wt-flex-wrap wt-mb-xs-2 wt-mb-md-0">
                    <div class="wt-mb-xs-1">
                        <span class="wt-display-inline-block wt-mr-xs-1" data-stars-svg-container>
    <input type="hidden" name="initial-rating" value="5" />
    <input type="hidden" name="rating" value="5" />
    <span class="wt-screen-reader-only">5 out of 5 stars</span>

    <span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="3"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span><span class="wt-icon wt-nudge-b-1 wt-icon--smaller wt-fill-beeswax" data-rating="4"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span></span>
        <span class="wt-text-title wt-nudge-l-3 wt-nudge-t-1">
            5
        </span>
</span>
                        <span data-clg-id="WtBadge" class="wt-badge wt-badge--default wt-badge--small wt-badge--border">
        This item

</span>
                    </div>
                    <div class="wt-hide-xs wt-show-md wt-mb-xs-1">
                        <div class="wt-display-flex-xs wt-align-items-center">
        <span class="wt-icon wt-icon--smaller-xs wt-mr-xs-1 wt-flex-shrink-xs-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#FFFBD8"/>
  <path d="M14.036 16.75c-.237-.288-.7-.975-.7-.975l-.275-.588s-.312-.962-.337-1.337c-.038-.713.15-1.25.437-1.912.563-1.276 1.688-2.113 3.15-2.476l.3-.112.1-.112-1.137-3.8-.363-.938c-.225.037-.65.225-.862.275-.95.25-1.713.662-2.5 1.075-.875.525-2.25 1.875-2.25 1.875s-1.288 1.325-1.675 2.3c-.125.338-.213.725-.313 1.125-.137.537-.237 1.75-.337 2.325-.113.625.212 2.162.212 2.162s.225.9.438 1.463a7.979 7.979 0 001.475 2.4s1.887-.962 2.037-1.075c.15-.113 1.275-.7 1.363-.75.1-.05.975-.35.975-.35l.462-.212s.038-.075.038-.088c.012-.012-.238-.275-.238-.275z" fill="#2638C0"/>
</svg></span>
    <p class="wt-text-body-small">
            <a
            href="/people/1v0vhht5?ref=l_review"
            rel="nofollow"
            aria-label="Reviewer Caitlyn"
            class="wt-text-link-no-underline wt-text-title-small fs-mask"
            data-review-username
            data-transaction-id="5332438349"
            >
        Caitlyn</a>
        <span class="wt-bl-xs wt-mr-xs-1 wt-ml-xs-1 wt-nudge-t-1 wt-nudge-r-1"></span>
        Dec 14, 2026
    </p>
</div>
                    </div>
                </div>

                <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-justify-content-space-between wt-align-items-flex-start">
                    <div class="wt-text-body">
                        <div class="max-height-review max-height-text-container is-long">
    <div data-review-text-toggle-wrapper>
<div data-clg-id="WtInlineToggle" class="wt-content-toggle--truncated-inline-multi wt-break-word wt-text-body">
    <div class="wt-content-toggle__trigger-wrapper">
        <button
                type="button"
                class="wt-content-toggle--ellipsis-btn"
                data-one-way="false"
                data-wt-content-toggle
                data-inline="multi"
                aria-controls="review-preview-toggle-31798149356"
        >
            <span class="etsy-icon wt-icon--base-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.25 12A2.25 2.25 0 1 1 2.75 12 2.25 2.25 0 0 1 7.25 12M14.25 12A2.25 2.25 0 1 1 9.75 12 2.25 2.25 0 0 1 14.25 12M21.25 12A2.25 2.25 0 1 1 16.75 12 2.25 2.25 0 0 1 21.25 12"/></svg></span>
            <span class="wt-screen-reader-only">Listing review by Caitlyn Watson</span>
        </button>
    </div>

    <p id="review-preview-toggle-31798149356" class="wt-text-truncate--multi-line wt-break-word wt-text-body" >
                    Very cute! Perfect quirky woodworkers shirt 

    </p>
</div>
    </div>
</div>
                    </div>
                </div>
                <div class="wt-show-xs wt-hide-md wt-mt-xs-3 wt-mb-xs-1">
                    <div class="wt-display-flex-xs wt-align-items-center">
        <span class="wt-icon wt-icon--smaller-xs wt-mr-xs-1 wt-flex-shrink-xs-0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#FFFBD8"/>
  <path d="M14.036 16.75c-.237-.288-.7-.975-.7-.975l-.275-.588s-.312-.962-.337-1.337c-.038-.713.15-1.25.437-1.912.563-1.276 1.688-2.113 3.15-2.476l.3-.112.1-.112-1.137-3.8-.363-.938c-.225.037-.65.225-.862.275-.95.25-1.713.662-2.5 1.075-.875.525-2.25 1.875-2.25 1.875s-1.288 1.325-1.675 2.3c-.125.338-.213.725-.313 1.125-.137.537-.237 1.75-.337 2.325-.113.625.212 2.162.212 2.162s.225.9.438 1.463a7.979 7.979 0 001.475 2.4s1.887-.962 2.037-1.075c.15-.113 1.275-.7 1.363-.75.1-.05.975-.35.975-.35l.462-.212s.038-.075.038-.088c.012-.012-.238-.275-.238-.275z" fill="#2638C0"/>
</svg></span>
    <p class="wt-text-body-small">
            <a
            href="/people/1v0vhht5?ref=l_review"
            rel="nofollow"
            aria-label="Reviewer Caitlyn"
            class="wt-text-link-no-underline wt-text-title-small fs-mask"
            data-review-username
            data-transaction-id="5332438349"
            >
        Caitlyn</a>
        <span class="wt-bl-xs wt-mr-xs-1 wt-ml-xs-1 wt-nudge-t-1 wt-nudge-r-1"></span>
        Dec 14, 2026
    </p>
</div>
                </div>

            </div>

            


        </div>
    </div>
</div></div>
				</div>

				<div
					class="
						wt-position-relative
						wt-display-flex-xs
						wt-flex-direction-column-xs
						wt-justify-content-center
						wt-align-items-center
						wt-flex-gap-xs-2
						wt-mb-xs-5
						wt-mb-lg-6
					"
				>
						<div class="wt-show-xs wt-hide-xl"><div
    class="wt-popover"
    id="reviews-disclaimer-tooltip"
    data-wt-popover
>
    <button
        type="button"
        data-wt-popover-trigger
        class="wt-popover__trigger wt-popover__trigger--underline wt-text-link wt-display-inline-flex-xs wt-align-items-center wt-sem-text-secondary"
        aria-describedby="reviews-disclaimer-tooltip-panel"
    >
        <span class="wt-text-body-small">
            Why these reviews?
        </span>
        <span class="wt-icon wt-icon--smaller-xs wt-pal-grid-ml-xs-050"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.059 17H10.677V14.744H13.059zM12.195 7C14.034 7 15.398 8.045 15.398 9.744 15.398 10.747 14.828 11.568 14.173 12.056L13.602 12.5C13.058 12.919 12.878 13.254 12.878 13.951H10.858C10.858 12.626 11.178 12.013 12.056 11.358L12.585 10.983C13.058 10.635 13.268 10.26 13.268 9.827 13.268 9.16 12.822 8.755 12.14 8.755 11.276 8.755 10.774 9.285 10.774 10.356H8.602C8.602 8.31 9.995 7 12.195 7"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C17.523 2 22 6.477 22 12S17.523 22 12 22 2 17.523 2 12 6.477 2 12 2M12 4.5A7.5 7.5 0 1 0 12 19.5 7.5 7.5 0 0 0 12 4.5"/></svg></span>
    </button>

    <div id="reviews-disclaimer-tooltip-panel" role="tooltip">
        <p class="wt-text-body-small">
            All reviews are from verified buyers. Reviews are shown automatically based on factors like recency, whether they include comments, your chosen language, and whether the rating reflects the typical experience with the shop.
        </p>
        <span class="wt-popover__arrow"></span>
    </div>
</div></div>
						<div class="wt-hide-xs wt-show-xl wt-position-absolute wt-position-left">
							<div
    class="wt-popover"
    id="reviews-disclaimer-tooltip"
    data-wt-popover
>
    <button
        type="button"
        data-wt-popover-trigger
        class="wt-popover__trigger wt-popover__trigger--underline wt-text-link wt-display-inline-flex-xs wt-align-items-center wt-sem-text-secondary"
        aria-describedby="reviews-disclaimer-tooltip-panel"
    >
        <span class="wt-text-body-small">
            Why these reviews?
        </span>
        <span class="wt-icon wt-icon--smaller-xs wt-pal-grid-ml-xs-050"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.059 17H10.677V14.744H13.059zM12.195 7C14.034 7 15.398 8.045 15.398 9.744 15.398 10.747 14.828 11.568 14.173 12.056L13.602 12.5C13.058 12.919 12.878 13.254 12.878 13.951H10.858C10.858 12.626 11.178 12.013 12.056 11.358L12.585 10.983C13.058 10.635 13.268 10.26 13.268 9.827 13.268 9.16 12.822 8.755 12.14 8.755 11.276 8.755 10.774 9.285 10.774 10.356H8.602C8.602 8.31 9.995 7 12.195 7"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C17.523 2 22 6.477 22 12S17.523 22 12 22 2 17.523 2 12 6.477 2 12 2M12 4.5A7.5 7.5 0 1 0 12 19.5 7.5 7.5 0 0 0 12 4.5"/></svg></span>
    </button>

    <div id="reviews-disclaimer-tooltip-panel" role="tooltip">
        <p class="wt-text-body-small">
            All reviews are from verified buyers. Reviews are shown automatically based on factors like recency, whether they include comments, your chosen language, and whether the rating reflects the typical experience with the shop.
        </p>
        <span class="wt-popover__arrow"></span>
    </div>
</div>
						</div>
							<div class="wt-align-self-center wt-width-full-xs wt-width-auto-sm">
<button data-clg-id="WtButton" class="wt-btn wt-btn--secondary wt-btn--small wt-width-full-xs wt-width-auto-sm" data-view-all-reviews-button="same-listing">
                        <span class="wt-pl-xs-2 wt-pr-xs-2">View all reviews for this item</span>

</button>
							</div>
				</div>
		</div>

	

	<div id="deep-dive-root"></div>
</div>
</div>
</div></div>
			<div id="meet_your_seller" class="wt-mb-xs-6 wt-mb-lg-9"><div class="listing-page-seller-cred wt-b-xs wt-rounded-01 wt-p-xs-3 wt-sem-bg-elevation-1">
        <div data-appears-component-name="shop_owners">
<div class="wt-width-full wt-display-flex-xs wt-flex-direction-column-xs" data-seller-cred
     
>
    
    <div class="seller-cred wt-width-full wt-display-flex-xs wt-justify-content-space-between wt-align-items-center wt-pal-grid-mb-xs-600">
    <div class="wt-display-flex-xs wt-align-items-flex-start">
        <div class="profile-avatar-container wt-pal-grid-mr-xs-150">
                <clg-profile-avatar badge="star-seller" size="largest" color="green" shape="1" name="Maksym"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><span class="clg-profile-avatar">
    <clg-shape class="clg-profile-avatar__shape" name="special_shape_01" size="largest" :size="size"  :border="border"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M60.004 115 16.754 103.245 5 59.996 16.755 16.755 60.004 5 103.245 16.755 115 59.996 103.245 103.245z" fill="currentColor"/></svg></template></clg-shape>
    <span class="clg-profile-avatar__circle"></span>
    <div class="clg-profile-avatar__content">
        <slot x-on:slotchange="SLOT_OCCUPIED"><div class="clg-profile-avatar__initial" x-text="name">Maksym</div></slot>
    </div>
    <div class="clg-profile-avatar__dot-indicator">
        <slot name="dot-indicator"></slot>
    </div>
    <div class="clg-profile-avatar__badge">
        <slot name="badge">
            <clg-logo
                name="etsyapp_fillcolor"
                class="clg-profile-avatar__badge-admin"
            ><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22 2H2V22H22z" fill="#F1641E"/><path d="M14.16 17.293H11.1C10.15 17.293 9.904 17.046 9.904 16.222V12.352H12.189C13.103 12.351 13.402 12.597 13.7 13.494L13.948 14.215C14.088 14.636 14.671 14.657 14.651 14.16A92 92 0 0 1 14.633 9.692C14.652 9.2 14.089 9.215 13.946 9.639L13.698 10.36C13.382 11.274 13.135 11.556 12.186 11.556H9.9V6.982C9.9 6.736 10.005 6.632 10.272 6.632H13.862C14.931 6.631 15.391 6.93 15.724 7.861L16.132 9.006C16.292 9.462 16.834 9.392 16.834 8.954L16.8 6.12C16.8 5.89 16.66 5.804 16.466 5.804H6.596C6.28 5.804 6.19 5.978 6.19 6.154 6.19 6.333 6.28 6.507 6.576 6.528 7.807 6.63 8.019 6.86 8.019 7.58V16.41C8.02 17.077 7.807 17.29 6.646 17.394 6.364 17.412 6.274 17.589 6.274 17.766 6.274 17.944 6.364 18.118 6.66 18.118H16.721C16.916 18.118 17.055 18.028 17.055 17.8L17.09 14.971C17.09 14.528 16.544 14.478 16.405 14.917L16.033 16.062C15.734 17.012 15.226 17.296 14.151 17.296" fill="#FAF6F3"/></svg>
</template></clg-logo>
            <div
                class="clg-profile-avatar__badge-star-seller"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="clg-inlined-icon" data-name="starseller" aria-hidden="true" fill="currentColor" height="1em" width="1em"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.283 1.547A1.06 1.06 0 0 1 12.756 1.55L15.194 3.923 18.535 4.077C19.085 4.103 19.525 4.547 19.545 5.1L19.68 8.67 21.988 11.322C22.338 11.724 22.338 12.324 21.986 12.725L19.667 15.369 19.517 18.937A1.06 1.06 0 0 1 18.503 19.954L15.162 20.092 12.716 22.453A1.06 1.06 0 0 1 11.243 22.45L8.806 20.077 5.466 19.924A1.06 1.06 0 0 1 4.456 18.902L4.32 15.335 2.012 12.682A1.065 1.065 0 0 1 2.014 11.28L4.334 8.636 4.48 5.066A1.06 1.06 0 0 1 5.494 4.048L8.836 3.908zM12.432 7.285A.47.47 0 0 0 11.568 7.285L11.373 7.737V7.738L10.474 9.825 9.384 9.925 7.722 10.08A.47.47 0 0 0 7.453 10.902L8.71 12.006 8.709 12.005 9.531 12.727 9.291 13.793 8.922 15.425A.47.47 0 0 0 9.623 15.933L12 14.52 14.378 15.933A.47.47 0 0 0 15.078 15.425L14.467 12.727 15.29 12.004V12.006L16.547 10.902A.47.47 0 0 0 16.279 10.08L14.614 9.925 13.526 9.825 12.627 7.738H12.626z"/></svg>
            </div>
        </slot>
    </div>
</span>
</template></clg-profile-avatar>
        </div>
        
        <div class="wt-align-self-center">
            <div class="wt-display-flex-xl wt-align-items-flex-end wt-flex-wrap">
                <div class="wt-pal-grid-mb-xs-100 wt-pal-grid-mr-xs-100">
                    <a class="wt-text-link-no-underline wt-text-heading-small--tight wt-sem-text-primary wt-pal-grid-mr-xs-050 wt-pal-grid-mb-xs-100 fs-mask" href="https://www.etsy.com/shop/FoggySnailStudio?ref=shop_profile&listing_id=4570646531">Maksym</a>
                </div>
                <div class="wt-display-flex-xs wt-align-items-flex-end wt-pal-grid-mb-xs-100 wt-pal-grid-pb-xs-025 wt-text-body wt-sem-text-secondary">
                    <a class="wt-text-link" href="https://www.etsy.com/shop/FoggySnailStudio?ref=shop_profile&listing_id=4570646531">FoggySnailStudio</a>
                        <span class="wt-pal-grid-ml-xs-100 wt-pal-grid-mr-xs-100">·</span>
                        <p>United States</p>
                </div>
            </div>
            <div class="wt-align-items-center wt-display-flex-xs wt-text-title-small wt-flex-wrap">
                <div
    class=""
    data-review-ratings-count
    data-rating="4.9"
    
>
        <div class="rating-and-reviews-count wt-display-flex-xs wt-align-items-center" data-tooltip-context="meet_your_seller">
                <span class="wt-tooltip wt-tooltip--bottom-right rating-calculation-tooltip" id="meet-your-seller-tooltip" data-tooltip-context="meet_your_seller" data-rating-calculation-tooltip>
    <button class="wt-tooltip__trigger  wt-sem-text-primary" aria-label="Rating information" aria-describedby="meet-your-seller-tooltip-panel">
        <span class="wt-icon wt-icon--smaller-xs rating-and-reviews-count__icon wt-nudge-b-2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.082 2.133C11.429 1.327 12.572 1.327 12.919 2.133L15.244 7.534 21.101 8.077C21.974 8.16 22.328 9.245 21.669 9.824L17.249 13.706 18.544 19.443C18.736 20.298 17.812 20.97 17.058 20.523L12 17.52 9.998 18.707V18.708L6.944 20.523C6.19 20.97 5.265 20.299 5.458 19.443L6.75 13.706 3.122 10.52V10.518L2.332 9.824C1.672 9.245 2.026 8.16 2.899 8.077L4.623 7.917 8.756 7.533 10.665 3.098z"/></svg></span>
    </button>
    <span id="meet-your-seller-tooltip-panel" role="tooltip" >
        We calculate this number using a recency-weighted average of all ratings, with a rating's value decreasing by half each year to best reflect the current experience.
    </span>
</span>
                    <span class="rating-and-reviews-count__avg-rating wt-text-title">4.9</span>
                        <button data-reviews-deep-dive-trigger class="wt-text-link-no-underline">
                    <span class="rating-and-reviews-count__reviews-count wt-text-body">
                        (174)
                    </span>
                    </button>
        </div>
</div>
                <span class="wt-text-body-small--tight wt-pal-grid-ml-xs-100 wt-pal-grid-mr-xs-100">·</span>
                <div class="wt-text-title">
    2.1k sales
</div>
                <span class="wt-text-body-small--tight wt-pal-grid-ml-xs-100 wt-pal-grid-mr-xs-100">·</span>
                <div data-appears-component-name="lp_seller_cred_tenure" data-appears-event-data='{"tenure":"5 months"}'>
<div class="wt-text-title">
    5 months on Etsy
</div>
</div>
            </div>
            
            <div class="wt-show-xs wt-hide-xl wt-pal-grid-mt-xs-150">
                <div class="wt-display-flex-xs">
                    <div data-follow-shop-region>
    <div data-action="follow-shop-button-container" class="wt-display-flex-xs wt-align-items-center">
        <input type="hidden" class="id" name="user_id" value="1260270518"/>
            <a
                href="https://www.etsy.com/signin?workflow=ZmF2b3JpdGVfdXNlcl9pZDoxMjYwMjcwNTE4OjE3OTgxNDk5NTY6ZjI5Njk3MjM5MGRiN2ExMmIzZjEzN2IxZjA5ODVhMTQ%3D&use_follow_text=1&from_page=https%3A%2F%2Fwww.etsy.com%2Flisting%2F4570646531%2Fwoodworker-gift-t-shirt-carpenter-diy%3Fls%3Ds%26ga_order%3Dmost_relevant%26ga_search_type%3Dall%26ga_view_type%3Dgallery%26ga_search_query%3Dshirt%2Bgifts%26ref%3Dsr_gallery-1-9%26sr_prefetch%3D1%26pf_from%3Dsearch%26pro%3D1%26bes%3D1%26sts%3D1%26content_source%3Ddd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%25253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788%26organic_search_click%3D1%26logging_key%3Ddd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788"
                rel="nofollow"
                data-downtime-overlay-type="clg/core/heart"
                data-supplemental-state--use_follow_text="true"
                class="inline-overlay-trigger favorite-shop-action inline-overlay-trigger favorite-shop-action wt-btn wt-btn--small wt-btn--tertiary wt-display-flex-xs wt-align-items-center wt-justify-content-center wt-width-full-xs wt-no-wrap seller-cred-button"
                aria-label="Follow shop"
                data-action="follow-shop-button"
                data-shop-id="66800860"
                data-source-name="listing_same_shop"
                data-module-name=""
            >
                <span class="etsy-icon wt-icon--smaller-xs" data-not-following-icon=""><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M17.54 4Q19.195 4 20.437 4.76A5.05 5.05 0 0 1 22.338 6.82Q23 8.122 23 9.73L22.987 10.177Q22.9 11.72 22.214 12.9L22.01 13.231A8 8 0 0 1 20.288 15.164C19.528 15.772 18.326 16.5 17 17.35 15.443 18.339 13.576 19.607 12.456 20.905L12.41 20.953A.62.62 0 0 1 11.59 20.953L11.546 20.904C10.435 19.615 8.605 18.37 7 17.35 5.84 16.606 4.774 15.957 4.017 15.399L3.712 15.163A8 8 0 0 1 1.989 13.231L1.786 12.901Q1.1 11.72 1.013 10.177L1 9.729Q1.001 8.122 1.661 6.82 2.24 5.68 3.261 4.958L3.563 4.76Q4.803 4 6.462 4L6.71 4.004C9.26 4.094 10.789 5.547 12 7 13.25 5.5 14.745 4 17.54 4M17.54 6.5C14.79 6.5 13.206 8.757 12.345 10.335A.395.395 0 0 1 11.654 10.335C10.794 8.757 9.21 6.5 6.461 6.5 5.84 6.5 5.378 6.622 5.017 6.809L4.867 6.893C4.437 7.156 4.121 7.496 3.891 7.95 3.644 8.44 3.5 9.016 3.5 9.73 3.5 10.57 3.679 11.179 3.946 11.644A5.7 5.7 0 0 0 5.273 13.212L5.525 13.404C6.155 13.867 7.085 14.434 8.343 15.24L8.956 15.635C9.922 16.264 11.02 17.02 12.001 17.862 13.211 16.826 14.592 15.918 15.657 15.24 17.096 14.32 18.103 13.71 18.727 13.212 19.224 12.812 19.667 12.3 20.053 11.644 20.32 11.179 20.5 10.57 20.5 9.729 20.5 9.016 20.356 8.44 20.11 7.95L20.018 7.785A2.5 2.5 0 0 0 19.289 6.995L19.133 6.893C18.75 6.658 18.248 6.5 17.539 6.5"/></svg></span>
                <span class="etsy-icon wt-icon--smaller-xs wt-display-none wt-text-brick" data-following-icon=""><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.54 4Q19.195 4 20.437 4.76A5.05 5.05 0 0 1 22.338 6.82Q23 8.122 23 9.73C23 10.945 22.735 12 22.214 12.9A8.1 8.1 0 0 1 20.288 15.164C19.528 15.772 18.326 16.5 17 17.35 15.443 18.339 13.576 19.607 12.456 20.905A.614.614 0 0 1 11.545 20.905C10.435 19.615 8.605 18.37 7 17.35 5.674 16.499 4.472 15.772 3.712 15.164A8.1 8.1 0 0 1 1.786 12.901C1.265 12.001 1 10.945 1 9.73Q1.001 8.122 1.661 6.82A5.05 5.05 0 0 1 3.563 4.76Q4.802 4 6.46 4C9.16 4 10.75 5.5 12 7 13.25 5.5 14.745 4 17.54 4"/></svg></span>
                    <span data-following-message class="wt-ml-xs-1 wt-display-none ">
                        Following
                    </span>
                    <span data-not-following-message class="wt-ml-xs-1 ">
                        Follow shop
                    </span>
        
        </a>
    </div>
    
</div>
                    <div class="wt-pal-grid-ml-xs-150"><a
    rel="nofollow"
    href="https://www.etsy.com/messages/new?with_id=1260270518&referring_id=4570646531&referring_type=listing&recipient_id=1260270518&from_action=contact-seller"
    
    class="wt-btn wt-btn--outline wt-btn--small wt-width-full-xs wt-no-wrap listing-page-contact-seller-button seller-cred-button contact-action convo-overlay-trigger inline-overlay-trigger"
    role="button"
    data-to_username="zqleeu7otsbkdoan"
    data-to_user_id="1260270518"
    data-to_user_display_name="Maksym"
        data-referring_type="listing"
        data-referring_id="4570646531"
    
    data-subject=""
    data-message=""
    
    aria-label="Message seller"
>
    
    
    <span>Message seller</span> 
    
    
</a></div>
                </div>
                    <p class="wt-sem-text-secondary wt-text-body-smaller wt-pal-grid-mt-xs-100">Typically responds within a few hours</p>
            </div>
        </div>
    </div>
    <div class="wt-hide-xs wt-show-xl">
        <div class="wt-display-flex-xs wt-flex-direction-column-xs wt-align-items-flex-end">
            <div>
                <div data-follow-shop-region>
    <div data-action="follow-shop-button-container" class="wt-display-flex-xs wt-align-items-center">
        <input type="hidden" class="id" name="user_id" value="1260270518"/>
            <a
                href="https://www.etsy.com/signin?workflow=ZmF2b3JpdGVfdXNlcl9pZDoxMjYwMjcwNTE4OjE3OTgxNDk5NTY6ZjI5Njk3MjM5MGRiN2ExMmIzZjEzN2IxZjA5ODVhMTQ%3D&use_follow_text=1&from_page=https%3A%2F%2Fwww.etsy.com%2Flisting%2F4570646531%2Fwoodworker-gift-t-shirt-carpenter-diy%3Fls%3Ds%26ga_order%3Dmost_relevant%26ga_search_type%3Dall%26ga_view_type%3Dgallery%26ga_search_query%3Dshirt%2Bgifts%26ref%3Dsr_gallery-1-9%26sr_prefetch%3D1%26pf_from%3Dsearch%26pro%3D1%26bes%3D1%26sts%3D1%26content_source%3Ddd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%25253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788%26organic_search_click%3D1%26logging_key%3Ddd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788"
                rel="nofollow"
                data-downtime-overlay-type="clg/core/heart"
                data-supplemental-state--use_follow_text="true"
                class="inline-overlay-trigger favorite-shop-action inline-overlay-trigger favorite-shop-action wt-btn wt-btn--small wt-btn--tertiary wt-display-flex-xs wt-align-items-center wt-justify-content-center wt-width-full-xs wt-no-wrap seller-cred-button"
                aria-label="Follow shop"
                data-action="follow-shop-button"
                data-shop-id="66800860"
                data-source-name="listing_same_shop"
                data-module-name=""
            >
                <span class="etsy-icon wt-icon--smaller-xs" data-not-following-icon=""><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M17.54 4Q19.195 4 20.437 4.76A5.05 5.05 0 0 1 22.338 6.82Q23 8.122 23 9.73L22.987 10.177Q22.9 11.72 22.214 12.9L22.01 13.231A8 8 0 0 1 20.288 15.164C19.528 15.772 18.326 16.5 17 17.35 15.443 18.339 13.576 19.607 12.456 20.905L12.41 20.953A.62.62 0 0 1 11.59 20.953L11.546 20.904C10.435 19.615 8.605 18.37 7 17.35 5.84 16.606 4.774 15.957 4.017 15.399L3.712 15.163A8 8 0 0 1 1.989 13.231L1.786 12.901Q1.1 11.72 1.013 10.177L1 9.729Q1.001 8.122 1.661 6.82 2.24 5.68 3.261 4.958L3.563 4.76Q4.803 4 6.462 4L6.71 4.004C9.26 4.094 10.789 5.547 12 7 13.25 5.5 14.745 4 17.54 4M17.54 6.5C14.79 6.5 13.206 8.757 12.345 10.335A.395.395 0 0 1 11.654 10.335C10.794 8.757 9.21 6.5 6.461 6.5 5.84 6.5 5.378 6.622 5.017 6.809L4.867 6.893C4.437 7.156 4.121 7.496 3.891 7.95 3.644 8.44 3.5 9.016 3.5 9.73 3.5 10.57 3.679 11.179 3.946 11.644A5.7 5.7 0 0 0 5.273 13.212L5.525 13.404C6.155 13.867 7.085 14.434 8.343 15.24L8.956 15.635C9.922 16.264 11.02 17.02 12.001 17.862 13.211 16.826 14.592 15.918 15.657 15.24 17.096 14.32 18.103 13.71 18.727 13.212 19.224 12.812 19.667 12.3 20.053 11.644 20.32 11.179 20.5 10.57 20.5 9.729 20.5 9.016 20.356 8.44 20.11 7.95L20.018 7.785A2.5 2.5 0 0 0 19.289 6.995L19.133 6.893C18.75 6.658 18.248 6.5 17.539 6.5"/></svg></span>
                <span class="etsy-icon wt-icon--smaller-xs wt-display-none wt-text-brick" data-following-icon=""><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.54 4Q19.195 4 20.437 4.76A5.05 5.05 0 0 1 22.338 6.82Q23 8.122 23 9.73C23 10.945 22.735 12 22.214 12.9A8.1 8.1 0 0 1 20.288 15.164C19.528 15.772 18.326 16.5 17 17.35 15.443 18.339 13.576 19.607 12.456 20.905A.614.614 0 0 1 11.545 20.905C10.435 19.615 8.605 18.37 7 17.35 5.674 16.499 4.472 15.772 3.712 15.164A8.1 8.1 0 0 1 1.786 12.901C1.265 12.001 1 10.945 1 9.73Q1.001 8.122 1.661 6.82A5.05 5.05 0 0 1 3.563 4.76Q4.802 4 6.46 4C9.16 4 10.75 5.5 12 7 13.25 5.5 14.745 4 17.54 4"/></svg></span>
                    <span data-following-message class="wt-ml-xs-1 wt-display-none ">
                        Following
                    </span>
                    <span data-not-following-message class="wt-ml-xs-1 ">
                        Follow shop
                    </span>
        
        </a>
    </div>
    
</div>
                <div class="wt-pal-grid-mt-xs-150"><a
    rel="nofollow"
    href="https://www.etsy.com/messages/new?with_id=1260270518&referring_id=4570646531&referring_type=listing&recipient_id=1260270518&from_action=contact-seller"
    
    class="wt-btn wt-btn--outline wt-btn--small wt-width-full-xs wt-no-wrap listing-page-contact-seller-button seller-cred-button contact-action convo-overlay-trigger inline-overlay-trigger"
    role="button"
    data-to_username="zqleeu7otsbkdoan"
    data-to_user_id="1260270518"
    data-to_user_display_name="Maksym"
        data-referring_type="listing"
        data-referring_id="4570646531"
    
    data-subject=""
    data-message=""
    
    aria-label="Message seller"
>
    
    
    <span>Message seller</span> 
    
    
</a></div>
            </div>
        </div>
            <p class="wt-sem-text-secondary wt-text-body-smaller wt-text-center-xs wt-pal-grid-mt-xs-100 wt-text-right-xs">Typically responds within a few hours</p>
    </div>
</div>
    <div data-appears-component-name="lp_seller_cred_badges" data-appears-event-data='{"has_ratings_badge":true,"has_convos_badge":true,"has_shipping_badge":true}'>
<div id="seller-cred-badges-container" class="seller-cred-badges-container anchor-pill__scroll-target
    wt-b-xs wt-bt-lg wt-br-lg-none wt-bl-lg-none wt-bb-lg-none
    wt-display-flex-xs wt-flex-direction-column-xs wt-flex-direction-row-lg wt-justify-content-space-evenly
    wt-mb-xs-4 wt-p-xs-2 wt-p-lg-0 wt-mb-md-6 wt-pt-lg-6
">
        <div class="seller-cred-badge
            wt-display-flex-xs wt-align-content-flex-start wt-flex-gap-xs-1
            wt-flex-lg-1 wt-flex-direction-column-lg wt-bb-xs wt-bb-lg-none wt-pb-xs-2 wt-pb-lg-0 wt-mr-lg-3
        ">
            <div class="wt-flex-shrink-0">
                <span class="wt-icon wt-icon--smaller-xs wt-icon--base-md"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" aria-hidden="true" focusable="false">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M23.4537 12.0025L18.6283 3.69132C18.5222 3.51048 18.3695 3.36037 18.1857 3.25614C18.0018 3.15191 17.7933 3.09725 17.5812 3.09766H1.59697C1.27703 3.09766 0.970191 3.22275 0.743957 3.44541C0.517723 3.66808 0.390625 3.97008 0.390625 4.28497V18.5327C0.390625 18.8476 0.517723 19.1496 0.743957 19.3723C0.970191 19.595 1.27703 19.7201 1.59697 19.7201H4.37164C4.51008 20.3911 4.87995 20.9943 5.41859 21.4276C5.95724 21.8609 6.63152 22.0977 7.32719 22.0977C8.02287 22.0977 8.69715 21.8609 9.23579 21.4276C9.77443 20.9943 10.1443 20.3911 10.2827 19.7201H15.2288C15.3672 20.3911 15.7371 20.9943 16.2757 21.4276C16.8144 21.8609 17.4887 22.0977 18.1843 22.0977C18.88 22.0977 19.5543 21.8609 20.0929 21.4276C20.6316 20.9943 21.0014 20.3911 21.1399 19.7201H22.4065C22.7265 19.7201 23.0333 19.595 23.2596 19.3723C23.4858 19.1496 23.6129 18.8476 23.6129 18.5327V12.5962C23.6136 12.388 23.5587 12.1832 23.4537 12.0025ZM6.3219 20.6072C6.61947 20.8029 6.96932 20.9074 7.32721 20.9074C7.80713 20.9074 8.26739 20.7197 8.60674 20.3857C8.94609 20.0517 9.13674 19.5987 9.13674 19.1264C9.13674 18.7741 9.03061 18.4298 8.83178 18.1369C8.63294 17.844 8.35034 17.6158 8.01969 17.481C7.68904 17.3462 7.32521 17.3109 6.97419 17.3796C6.62318 17.4483 6.30075 17.618 6.04769 17.867C5.79462 18.1161 5.62228 18.4335 5.55246 18.7789C5.48264 19.1244 5.51847 19.4825 5.65543 19.8079C5.79239 20.1334 6.02432 20.4115 6.3219 20.6072ZM13.9477 5.47227V11.4088H19.4607L16.0286 5.47227H13.9477ZM17.179 20.6072C17.4766 20.8029 17.8265 20.9074 18.1843 20.9074C18.6643 20.9074 19.1245 20.7197 19.4639 20.3857C19.8032 20.0517 19.9939 19.5987 19.9939 19.1264C19.9939 18.7741 19.8877 18.4298 19.6889 18.1369C19.4901 17.844 19.2075 17.6158 18.8768 17.481C18.5462 17.3462 18.1823 17.3109 17.8313 17.3796C17.4803 17.4483 17.1579 17.618 16.9048 17.867C16.6518 18.1161 16.4794 18.4335 16.4096 18.7789C16.3398 19.1244 16.3756 19.4825 16.5126 19.8079C16.6495 20.1334 16.8815 20.4115 17.179 20.6072Z"/>
</svg></span>
            </div>
            <p>
                <span class="wt-text-title">Smooth shipping</span>
                <span class="wt-text-body">Has a history of shipping on time with tracking.</span>
            </p>
        </div>
        <div class="seller-cred-badge
            wt-display-flex-xs wt-align-content-flex-start wt-flex-gap-xs-1
            wt-flex-lg-1 wt-flex-direction-column-lg wt-pt-xs-2 wt-pt-lg-0 wt-ml-lg-3 wt-bb-xs wt-bb-lg-none wt-pb-xs-2 wt-pb-lg-0 wt-mr-lg-3
        ">
            <div class="wt-flex-shrink-0">
                <span class="wt-icon wt-icon--smaller-xs wt-icon--base-md"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -2 29 25" aria-hidden="true" focusable="false">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M5.25632 4.09766C4.94769 4.09766 4.6517 4.22559 4.43347 4.45331C4.21524 4.68104 4.09263 4.98989 4.09263 5.31194V7.83392H1.76525C1.45662 7.83392 1.16063 7.96185 0.942399 8.18958C0.724165 8.4173 0.601562 8.72616 0.601562 9.04821C0.601562 9.37025 0.724165 9.67911 0.942399 9.90684C1.16063 10.1346 1.45662 10.2625 1.76525 10.2625H6.42001C6.72864 10.2625 7.02463 10.3904 7.24287 10.6181C7.4611 10.8459 7.5837 11.1547 7.5837 11.4768C7.5837 11.7988 7.4611 12.1077 7.24287 12.3354C7.02463 12.5631 6.72864 12.6911 6.42001 12.6911H2.92894C2.62031 12.6911 2.32432 12.819 2.10609 13.0467C1.88786 13.2744 1.76525 13.5833 1.76525 13.9053C1.76525 14.2274 1.88786 14.5363 2.10609 14.764C2.32432 14.9917 2.62031 15.1196 2.92894 15.1196H5.25632C5.56495 15.1196 5.86094 15.2476 6.07918 15.4753C6.29741 15.703 6.42001 16.0119 6.42001 16.3339C6.42001 16.656 6.29741 16.9648 6.07918 17.1925C5.86094 17.4203 5.56495 17.5482 5.25632 17.5482H4.09263V19.8834C4.09263 20.2054 4.21524 20.5143 4.43347 20.742C4.6517 20.9697 4.94769 21.0977 5.25632 21.0977H27.7246C28.3669 21.0977 28.8883 20.5537 28.8883 19.8834V5.31194C28.8883 4.64166 28.3669 4.09766 27.7246 4.09766H5.25632ZM26.413 8.93167L19.219 14.7687C18.7989 15.11 18.2089 15.11 17.7888 14.7687L10.5961 8.93289C9.93393 8.39496 10.0166 7.32639 10.7532 6.90746C11.1593 6.67553 11.6597 6.71803 12.0251 7.01432L17.7912 11.693L18.5045 12.2734L24.9851 7.01553C25.3505 6.71924 25.8509 6.67674 26.257 6.90867C26.9925 7.32639 27.0751 8.39496 26.413 8.93167Z"/>
</svg></span>
            </div>
            <p>
                <span class="wt-text-title">Speedy replies</span>
                <span class="wt-text-body">Has a history of replying to messages quickly.</span>
            </p>
        </div>
        <div class="seller-cred-badge
            wt-display-flex-xs wt-align-content-flex-start wt-flex-gap-xs-1
            wt-flex-lg-1 wt-flex-direction-column-lg wt-pt-xs-2 wt-pt-lg-0 wt-ml-lg-3
        ">
            <div class="wt-flex-shrink-0">
                <span class="wt-icon wt-icon--smaller-xs wt-icon--base-md"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M20.5 3.5A1.5 1.5 0 0 1 22 5V18A1.5 1.5 0 0 1 20.5 19.5H12.25L7.193 22.871A.767.767 0 0 1 6 22.232V19.5H3.5A1.5 1.5 0 0 1 2 18V5A1.5 1.5 0 0 1 3.5 3.5zM12.435 7.034A.47.47 0 0 0 11.57 7.034L11.376 7.486 11.373 7.487 10.476 9.573 8.216 9.783H8.214L7.724 9.83A.47.47 0 0 0 7.456 10.651L9.532 12.476 9.033 14.69H9.034L8.926 15.175A.47.47 0 0 0 9.625 15.683L11.063 14.828H11.06L12.002 14.27 14.381 15.683A.47.47 0 0 0 15.08 15.175L14.71 13.544 14.47 12.477 15.293 11.752V11.755L16.55 10.65A.47.47 0 0 0 16.282 9.831L15.788 9.783V9.782L13.528 9.573z"/></svg></span>
            </div>
            <p>
                <span class="wt-text-title">Rave reviews</span>
                <span class="wt-text-body">Average review rating is 4.8 or higher.</span>
            </p>
        </div>
</div>
</div>
    <div data-appears-component-name="listing_page_shop_reviews">
<div id="mys-shop-reviews-root" class="anchor-pill__scroll-target" data-shop-id="66800860" data-shop-reviews-count="174" data-listing-id="4570646531"></div>
</div>
</div>
</div>
            <div data-listing-page-desktop-async-mfts class="wt-pt-xs-0" id="same-shop">
                <div data-neu-spec-placeholder="1" id="neu-spec-b63b311790685f84ace86f121fd1c093">
    <script type="text/json" data-neu-spec-placeholder-data="1">{"spec_name":"Etsy\\Modules\\ListingPage\\Recommendations\\SameShop\\AsyncApiSpec","args":{"listing_id":4570646531,"shop_id":66800860,"ship_to_country_id":171,"vat_region":"PE","sash_reorder_variant":null,"is_external_referrer":false,"hide_favorite_hearts":false,"is_eligible_for_browsy_elp_v2":false,"is_eligible_for_pathways_mweb":false,"is_external_landing":false,"has_dynamic_mission_headers":false}}</script>
    <p class="wt-screen-reader-only">Loading recommendations</p>
<div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-3 wt-skeleton-ui--title-01 wt-skeleton-ui--width-40"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
<ul class="responsive-listing-grid wt-grid wt-grid--block wt-justify-content-flex-start wt-mb-xs-8 wt-mb-lg-0 wt-list-unstyled wt-width-full">
    <li class="wt-grid__item-xs-3 wt-grid__item-xl-3 wt-grid__item-lg-3 wt-grid__item-md-3 wt-flex-shrink-xs-1">
        <div class="wt-transparent-card wt-display-block">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-mb-xs-1 wt-skeleton-ui--image-landscape"
    aria-hidden="true"
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-skeleton-ui--body-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </li>
    <li class="wt-grid__item-xs-3 wt-grid__item-xl-3 wt-grid__item-lg-3 wt-grid__item-md-3 wt-flex-shrink-xs-1">
        <div class="wt-transparent-card wt-display-block">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-mb-xs-1 wt-skeleton-ui--image-landscape"
    aria-hidden="true"
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-skeleton-ui--body-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </li>
    <li class="wt-grid__item-xs-3 wt-grid__item-xl-3 wt-grid__item-lg-3 wt-grid__item-md-3 wt-flex-shrink-xs-1">
        <div class="wt-transparent-card wt-display-block">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-mb-xs-1 wt-skeleton-ui--image-landscape"
    aria-hidden="true"
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-skeleton-ui--body-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </li>
    <li class="wt-grid__item-xs-3 wt-grid__item-xl-3 wt-grid__item-lg-3 wt-grid__item-md-3 wt-flex-shrink-xs-1">
        <div class="wt-transparent-card wt-display-block">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-mb-xs-1 wt-skeleton-ui--image-landscape"
    aria-hidden="true"
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-skeleton-ui--body-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </li>
</ul>
</div>
            </div>
    </div></div>
		</div>
	</div>
</div>
                    </div>
                </div> 
            </div> 
        </div>

        <div class="other-info">

    


    <div id="recs_ribbon_container">
    <div class="wt-position-relative wt-body-max-width wt-pl-xs-2 wt-pr-xs-2 wt-pl-md-4 wt-pr-md-4 wt-pl-lg-5 wt-pr-lg-5">
            <div data-listing-page-lazy-loaded-bottom-section data-ymal-and-prolist-section>
                <div class="wt-pt-xs-0 wt-mb-xs-8">
                    <div data-neu-spec-placeholder="1" id="neu-spec-429e4516225533cf8c44264e0f6e04f8">
    <script type="text/json" data-neu-spec-placeholder-data="1">{"spec_name":"Etsy\\Modules\\ListingPage\\Recommendations\\CombinedAdsAndRecs\\ApiSpec","args":{"listing_id":4570646531,"user_id":0,"module_placement":"external_bot","ymal_offset":0,"is_external_landing":false,"force_set_offset":false,"is_external_referrer":false,"hide_favorite_hearts":false,"is_from_OSA":false,"shop_id":66800860,"vat_region":"PE","ship_to_country":171,"selected_listing_variation_ids":[],"fill_to_total_count":0}}</script>
    <p class="wt-screen-reader-only">Loading...</p>
<div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-4 wt-skeleton-ui--heading-02 wt-skeleton-ui--width-60"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
<div class="wt-bt-xs-1 wt-b-md-0 wt-grid wt-grid--block wt-mb-xs-2
    wt-mt-xs-3">
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
        <div class="
                
             wt-grid__item-xs-6 wt-grid__item-md-4 
             wt-grid__item-xs-6 wt-grid__item-md-4 
                wt-grid__item-lg-2 wt-grid__item-xl-2
                
            wt-flex-shrink-xs-1 wt-mb-xs-2
        ">
            <a href="" class="wt-transparent-card wt-display-block wt-pb-xs-8">
                <div class="wt-skeleton-ui wt-skeleton-ui--custom-color wt-skeleton-ui--image-landscape"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-mt-xs-1"></div>
                <div class="wt-skeleton-ui wt-skeleton-ui--body-01 wt-skeleton-ui--width-80 wt-mt-xs-1"></div>
            </a>
        </div>
</div>
</div>
                </div>
            </div>
    </div>
</div>





    

    
</div>

<div class="wt-body-max-width wt-mb-xs-6 wt-pr-xs-2 wt-pl-xs-2 wt-pl-md-4 wt-pr-md-4 wt-pl-lg-5 wt-pr-lg-5">
        <div data-listing-page-lazy-loaded-collection-section>
            <div data-neu-spec-placeholder="1" id="neu-spec-0ad6e27d1cca64a74cb5be97ef0c59dd">
    <script type="text/json" data-neu-spec-placeholder-data="1">{"spec_name":"Etsy\\Modules\\CollectionRecsV2\\ApiSpec","args":{"listing_ids":[4570646531],"is_browsy_elp":false}}</script>
    <div class="wt-block-grid-xs-2">
    <div class="wt-block-grid__item" style="width: 86px; flex: 0 0 86px;">
        <div class="wt-skeleton-ui wt-skeleton-ui--image-square wt-rounded-01 wt-overflow-hidden">
            <div class="wt-screen-reader-only">
                Loading...
            </div>
        </div>
    </div>
    <div class="wt-block-grid__item" style="flex: 1;">
        <div class="wt-flex wt-flex-wrap">
            <div class="wt-skeleton-ui wt-skeleton-ui--title-02">
                <div class="wt-screen-reader-only">
                    Loading...
                </div>
            </div>
            <div class="wt-mt-xs-1 wt-skeleton-ui wt-skeleton-ui--title-01" style="width: 35% !important;">
                <div class="wt-screen-reader-only">
                    Loading...
                </div>
            </div>
        </div>

    </div>
</div>
<div class="wt-block-grid-lg-4 wt-block-grid-md-2 wt-block-grid-xs-1  two_by_two_cards wt-mt-xs-4 redesign css-grid-four wt-pl-md-1 wt-pl-lg-0 wt-pr-md-1 wt-mb-xs-2">
    <div
        class="wt-block-grid__item wt-block-grid__item wt-block-grid__item collection-card-container-v2 wt-display-flex-xs wt-width-full wt-justify-content-center wt-pb-xs-5 wt-pb-lg-0 wt-pb-xl-1 wt-nudge-b-2 wt-pt-xs-0 extra-padding">
        <div class="wt-skeleton-ui wt-skeleton-ui--image-square">
            <div class="wt-screen-reader-only">
                Loading...
            </div>
        </div>
    </div>
    <div
        class="wt-block-grid__item wt-block-grid__item wt-block-grid__item collection-card-container-v2 wt-display-flex-xs wt-width-full wt-justify-content-center wt-pb-xs-5 wt-pb-lg-0 wt-pb-xl-1 wt-nudge-b-2 wt-pt-xs-0 extra-padding">
        <div class="wt-skeleton-ui wt-skeleton-ui--image-square">
            <div class="wt-screen-reader-only">
                Loading...
            </div>
        </div>
    </div>
    <div
        class="wt-block-grid__item wt-block-grid__item wt-block-grid__item collection-card-container-v2 wt-display-flex-xs wt-width-full wt-justify-content-center wt-pb-xs-5 wt-pb-lg-0 wt-pb-xl-1 wt-nudge-b-2 wt-pt-xs-0 extra-padding">
        <div class="wt-skeleton-ui wt-skeleton-ui--image-square">
            <div class="wt-screen-reader-only">
                Loading...
            </div>
        </div>
    </div>
    <div
        class="wt-block-grid__item wt-block-grid__item wt-block-grid__item collection-card-container-v2 wt-display-flex-xs wt-width-full wt-justify-content-center wt-pb-xs-5 wt-pb-lg-0 wt-pb-xl-1 wt-nudge-b-2 wt-pt-xs-0 extra-padding">
        <div class="wt-skeleton-ui wt-skeleton-ui--image-square">
            <div class="wt-screen-reader-only">
                Loading...
            </div>
        </div>
    </div>
</div>
</div>
        </div>


    
    

    <div data-listing-page-lazy-loaded-bottom-section>
            <div data-neu-spec-placeholder="1" id="neu-spec-c4bee516f78d2cc3a5fb134078098678">
    <script type="text/json" data-neu-spec-placeholder-data="1">{"spec_name":"Listzilla_ApiSpecs_Tags_Landing","args":{"listing_id":4570646531,"shop_id":66800860,"is_raised_tags":false,"click_queries":["goose woodwork shirt","adult quote shirt","woodworker shirt","wood working","t shirt","best seller shirt","work and career memes tee","woodworking tshirts","woodworking shirt","woodworking plans","woodworking magnets","woodworking gifts","wood working tools","shawn craft tshirts woodworking","men's shirts","gifts for woodworkers","gift for woodworkers","sawdust t shirt uk","gift woodworker","woodworkers shirt","woman woodworker","t shirt with chopping wood","woodworker tee","something for a good woodworker","comfort colors men's woodworking","sawdust shirt","woodworking shirts silly goose","carving tshirt","wood worker preasnr","wood working women tshirts","woodworker gift t-shirt","woodcarving t shirt","carpenter tee shirts","woodworker goose tshirt","shawncraft sawdust","woodworker brain t-shirt with pocket","t shirt for woodworkers","woodwork shirt","womens woodworking clothing","canning gifts for men","woodworking hobbyist","woodworking funny tees","i can build that shirt","dads woodwork tee","100% chance of sawdust","woodworker gifts women","i require lumber","dad shirt funny woodworking","tall man tshirts","woodworking shop gift","silly goose woodworking tshirt","woodworker gifts men","t shirts men woodworking","saw dust t shirt","woodworkers tshirt men","woodworker brain t-shirt","off to make more sawdust","funny woodworking t shirts women","i can build that tshirt","wood working tee shirts","woodwork t shirts","cabinet maker shirt","woodworking womens","woodcarving tshirts","wood t shirts","woodworking graphic tees","woodworker funny shirt","woodworking woman","wood worker christmas tshirt","remodeling womens shirt","wood t-shirts","woodturning t shirts","t shirt funny woodworking","enjoy wood","female woodworker gifts","gifts for woodworking lovers","woodworker tee shirt","sawdust therapy shirt","wood worker tshirt","woodworking tees","men's wood worker t shirts","wood turning t-shirts","woodworking shirts","funny wood working shirt","there is no scrap wood","f off i m woodworking","wood workers tshirt men","carpenter tshirts","woodcarving tshirt","long sleeved woodworking tee","wood working tshirts","woodworkers gifts","tools sweatshirts","wood working t shirt","woodworker tshirts","carpentry shirts","woodworker shirt funny","woodworking clothing","woodworking tshirt designs printable","toddler woodworking shirt","woodcraft t shirt","trending woodworking t-shirts","shirt carpenter","funny wood working tshirts","woodworkers brain tshirt","woodworking dad shirt","mens tall t shirts woodworking","sawblade shirt","woodworkers tshirt","carpenter mom shirt","carpentry shirt","wood hobby t shirt","wood carving whittling t shirt","t-shirts for wood turners","woodworker shirts","woodworker t-shirt","woodworker t shirts","coffee and tools t shirt","funny woodworking tee","woodworking tshirt funny","carpenter t shirts","woodworkers t shirt","wood working shirt","construction carpenter shirts funny","woodturning shirt men","sawdust tshirt","women woodworker","gifts for woodworking women","sawdust life shirt","funny woodworking shirt","off to make sawdust","woodworking tee shirt","funny woodworkers shirt","woodworking t shirts for men","shirt for woodworker","workshop tshirt","woodworker tshirt","wood working shirts for women","woodworker in seventies","workshop tee","funny woodworking tshirt","wood working shirts","lincoln woodworks","the daily commute woodworker shirt","custom wood carving tools","wood cat tree shirt","wood logger gifts","funny gift for dad woodworker","long sleeve woodworking shirt","wood working tshirt","wood working t shirts","funny woodworker shirt","best woodworker","carpentry tshirt","gifts for woodcarver","whittling t shirt","sawdust t shirt","i turn trees into things","woodcarving t shirts","hayes rutherford woodworking","worlds most okayest woodworker","woodworking tee","woodwork t shirt","sawdust happens","woodworking t shirt","funny woodworking t shirts","scrap wood t-shirt","funny woodworker shirts","carpenter shirt","handywoman shirt","seed dealer shirt mens","funny woodworking t-shirt","a gift for a woodworker","carpentry t shirts","the daily commute shirt","woodworker brain tshirt","woodworking is my cardio","woodworking sweatshirt men","wood colour tshirt","wood working gift ideas","woodworker tshirt men","carpenter wood tote","morning wood shirt","tshirt for woodworker","woodworker brain shirt","jasco goods woodworking","woodworking shirt funny","whittling tshirts","i can build that","wood t-shirt","wood carver shirt","make sawdust t shirt","workshop shirt comfort colors","mens woodworking tee","woodworking tshirt men","timber shirt","wood worker shirt","tools tshirt men","handmade woodworking gifts","woodworker t shirt","funny carpenter shirt","funny woodworking tees","woodworking shirts funny","carpenter's wife t shirts","the factory of wood","dad gifts for woodworkers","custom woodworking shirt","woodworking tshirt designs","wood carving tshirts","rock paper scissors tablesaw shirt","funny woodworking shirts"],"visual_internal_enabled":true,"visual_external_enabled":true}}</script>
    <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-2 wt-skeleton-ui--width-60 wt-skeleton-ui--heading-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
<div class="wt-overflow-hidden">
    <div class="tags-section-container wt-display-flex-xs wt-flex-wrap wt-grid">
        <div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div><div class="wt-pr-xs-2 wt-pb-xs-2 wt-grid__item-xl-2 wt-grid__item-lg-3 wt-grid__item-md-4 wt-grid__item-xs-6">
    <div class="wt-display-flex-xs wt-rounded-02 wt-b-xs">
        <div class="tag-image-card-placeholder wt-m-xs-1">
            <div
    data-clg-id="WtSkeletonImage"
    class="wt-skeleton-ui wt-rounded-01 wt-skeleton-ui--image-square"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
        <div class="wt-flex-grow-xs-1 wt-pr-xs-2 wt-pl-xs-1 wt-display-flex-xs wt-flex-direction-column-xs wt-justify-content-center wt-align-items-center">
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-mb-xs-1 wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
            <div
    data-clg-id="WtSkeletonText"
    class="wt-skeleton-ui wt-line-height-tight wt-text-heading-small wt-skeleton-ui--title-01"
    
>
    <div class="wt-screen-reader-only">
        Loading
    </div>
</div>
        </div>
    </div>
</div>
    </div>
</div>
</div>
    </div>
    
    
    
    <div class="wt-display-flex-xs wt-justify-content-space-between wt-align-items-center wt-flex-direction-row-lg wt-flex-direction-column-xs wt-mb-md-4">
    <div class="wt-display-flex-xs wt-align-items-center wt-flex-direction-row-lg wt-flex-direction-column-xs">
            <div class="wt-pr-xs-2 wt-text-caption">
                Listed on Dec 23, 2026
            </div>
            <div class="wt-text-caption">
                <a rel="nofollow" class="wt-text-link" href="/listing/4570646531/woodworker-gift-t-shirt-carpenter-diy/favoriters?ref=l2-collection-count">
                291 favorites
                </a>
            </div>
    </div>

</div>
    
    <div class="wt-text-caption wt-text-center-xs wt-text-left-lg">
        <a href="https://www.etsy.com/?ref=breadcrumb_listing">Homepage</a>
            <span class="etsy-icon wt-sem-text-secondary wt-icon--smallest-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
        <a href="https://www.etsy.com/c/clothing?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=breadcrumb_listing&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1">Clothing</a>
            <span class="etsy-icon wt-sem-text-secondary wt-icon--smallest-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
        <a href="https://www.etsy.com/c/clothing/gender-neutral-adult-clothing?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=breadcrumb_listing&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1">Gender-Neutral Adult Clothing</a>
            <span class="etsy-icon wt-sem-text-secondary wt-icon--smallest-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
        <a href="https://www.etsy.com/c/clothing/gender-neutral-adult-clothing/tops-and-tees?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=breadcrumb_listing&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1">Tops & Tees</a>
            <span class="etsy-icon wt-sem-text-secondary wt-icon--smallest-xs"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.107 3.867A.5.5 0 0 0 8.4 3.867L7.646 4.621A.5.5 0 0 0 7.602 5.274L12.643 11.998 7.602 18.722A.5.5 0 0 0 7.646 19.376L8.401 20.13A.5.5 0 0 0 9.108 20.13L16.71 12.529A.75.75 0 0 0 16.71 11.47z"/></svg></span>
        <a href="https://www.etsy.com/c/clothing/gender-neutral-adult-clothing/tops-and-tees/tshirts?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=breadcrumb_listing&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&explicit=1">T-shirts</a>
</div>
    
    <div id="google-one-tap-modal-div" class="google-one-tap-modal-div">
</div>

    <div data-wt-overlay id="user-lists-overlay" class="wt-overlay wt-display-none wt-position-fixed wt-position-bottom wt-overlay--has-close-icon collection-list-overlay " role="dialog" aria-hidden="true" aria-modal="false" aria-labelledby="collection-modal-title"
    data-animations='{ "open": { "mask": "wt-animated wt-animated--appear-02", "content": "wt-animated wt-animated--appear-02" }, "close": { "mask": "wt-animated wt-animated--disappear-02", "content": "wt-animated wt-animated--disappear-02" } }'
>
    <div class="wt-overlay__modal collection-list-overlay-view wt-display-flex-xs wt-pb-xs-0 wt-pb-md-4 " data-overlay-modal>
        <div data-collection-list data-max-characters="50" class="favorites-modal-collection-list wt-width-full">
    <button class="wt-btn wt-btn--icon wt-btn--tertiary wt-btn--light  wt-overlay__close-icon
        "
        data-wt-overlay-close data-overlay-initial-focus aria-label="Close">
        <span class="etsy-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.836 3.768A1 1 0 0 1 19.286 3.73L20.27 4.714A1 1 0 0 1 20.232 6.164L13.742 12 20.232 17.836A1 1 0 0 1 20.27 19.286L19.287 20.27A1 1 0 0 1 17.836 20.232L12 13.742 6.165 20.232A1 1 0 0 1 4.713 20.27L3.73 19.287A1 1 0 0 1 3.768 17.836L10.258 12 3.767 6.165A1 1 0 0 1 3.73 4.714L4.713 3.73A1 1 0 0 1 6.165 3.768L12 10.258z"/></svg></span>
    </button>
    <div data-collection-list-section class="favorites-modal--collection-list-section wt-position-relative wt-flex-direction-column-xs wt-height-full wt-align-items-center">
        <div class="wt-overlay__header wt-display-flex-xs wt-align-items-center wt-justify-content-center ">

            <img src="https://www.etsy.com/images/grey.gif" alt="An image of the listing you can save" class="wt-mr-xs-2 wt-mr-md-3 add-to-list-overlay--img" />

            <h2 class="wt-text-heading" id="collection-modal-title">
                <span data-collections-modal-title class="">
                    Add to collection
                </span>
                <span data-registry-modal-title class="wt-display-none">
                    Add to registry
                </span>
            </h2>
        </div>
        <div class="collection-list-loading-container" data-spinner-container>
            <div class="wt-spinner wt-spinner--02">
                <div>Loading</div>
            </div>
        </div>
        <div class="wt-display-none collection-list-loading-container" data-collection-list-fail-state>
            <div class="wt-vertical-center wt-text-center-xs wt-sem-text-secondary">
                <p>Hmm, something went wrong.</p>
                <p>Try that again.</p>
            </div>
        </div>
        <fieldset class="wt-max-width-full wt-pr-xs-2 wt-pal-grid-pt-xs-050 wt-pal-grid-pl-xs-050 wt-overflow-scroll">
            <div class="wt-display-none wt-width-full wt-action-group wt-action-group--image wt-list-inline wt-mb-xs-0" data-collection-list-content>
                <span class="wt-p-xs-0 wt-width-full wt-mb-xs-2" >
                    <input type="checkbox" id="create_new_list" hidden />
                    <label role="button" tabindex="0" data-add-list-trigger class="add-to-list-overlay-row wt-width-full wt-display-flex-xs wt-align-items-center">
                        <div class="add-list--trigger add-to-list-overlay-row--icon wt-sem-text-on-surface-dark wt-rounded-02 wt-overflow-hidden wt-display-flex-xs wt-justify-content-center wt-align-items-center">
                            <span class="etsy-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.696 2.5A1 1 0 0 1 13.694 3.553L13.32 10.68 20.447 10.306A1 1 0 0 1 21.5 11.304V12.696A1 1 0 0 1 20.447 13.694L13.32 13.32 13.694 20.447A1 1 0 0 1 12.696 21.5H11.304A1 1 0 0 1 10.306 20.447L10.68 13.32 3.553 13.694A1 1 0 0 1 2.5 12.696V11.304A1 1 0 0 1 3.553 10.306L10.68 10.68 10.306 3.553A1 1 0 0 1 11.304 2.5z"/></svg></span>
                        </div>
                        <p class="wt-pl-xs-2 wt-text-title-01">
                            Create new collection
                        </p>
                    </label>
                </span>
                
                
                
                
            </div>
        </fieldset>
        <div class="wt-overlay__sticky-footer-container wt-bt-xs wt-width-full">
            <div class="wt-overlay__footer wt-justify-content-flex-end wt-pt-md-4">
                <div class="wt-overlay__footer__action">
                    <button type="button" class="wt-btn wt-btn--primary wt-pr-md-7 wt-pl-md-7" data-wt-overlay-close>Done</button>
                </div>
            </div>
        </div>
    </div>
    <div class="wt-display-none" data-add-collection-section data-listing-id="">
        <div data-collection-list-add>
    <div class="wt-overlay__header">
        <h3 class="wt-text-heading wt-text-center-xs">
            Create new collection
        </h3>
    </div>
    <div class="wt-display-flex-xs wt-flex-direction-row-xs wt-align-items-baseline">
        <div class="wt-validation wt-width-full">
            <label class="wt-label" for="edit-list">Name</label>
            <input data-add-collection-input autofocus aria-invalid="false" type="text" class="wt-input" id="edit-list" placeholder="Gifts, Home, Wedding, etc.">
            <div class="wt-display-flex-xs wt-justify-content-space-between">
                <div>
                    <div data-duplicated-name-alert data-error="duplicate_name" class="wt-validation__message wt-validation__message--is-hidden wt-sem-text-critical">You've already used that name</div>
                    <div data-too-long-alert data-error="too_long" class="wt-validation__message wt-validation__message--is-hidden wt-sem-text-critical">
                        Collection name is too long
                    </div>
                </div>
                <p class="wt-text-right-xs wt-sem-text-secondary wt-mt-md-1" data-character-count>50</p>
            </div>
        </div>
    </div>
    <div class="wt-display-flex-sm wt-flex-direction-column-xs wt-flex-direction-row-md wt-justify-content-space-between wt-mt-xs-1">
            <div class="wt-mb-xs-5 wt-mb-md-0">
                <legend class="wt-text-title-01 wt-mt-xs-1">
                    Set to private?
                </legend>
                <p class="wt-text-body-01 wt-max-width-sm wt-ml-xs-0">
                    Keep collections to yourself or inspire other shoppers! Keep in mind that anyone can view public collections—they may also appear in recommendations and other places.
                    <a href="https://www.etsy.com/legal/privacy/" target="_blank">View Etsy’s Privacy Policy</a></p>
            </div>
            <div>
                    <div
                        id="collection-privacy-control"
                        class="wt-display-flex-md wt-flex-direction-column-xs wt-align-items-center"
                        data-label-yes="Private"
                        data-label-no="Public"
                        data-selector="toggle-switch">
                        <div data-clg-id="WtSwitchInput" class="wt-switch__wrapper" data-wt-props-small="true" data-wt-props-label-text="Set to private?" data-wt-props-label-type="hidden" data-wt-neu-rendered>
    
    <div class="wt-switch__frame">
        <input
            type="checkbox"
            class="wt-switch wt-switch--small"
            id="wt-switch-6b2d94eca309d"
        />
        <label class="wt-switch__toggle" for="wt-switch-6b2d94eca309d">
            <span class="wt-screen-reader-only">
                Set to private? 
            </span>
        </label>
    </div>
    
</div>

                        <div class="wt-display-flex-xs wt-flex-direction-row-reverse-xs wt-align-items-center wt-justify-content-flex-end wt-nudge-t-2">
                            <span data-toggle-private-text class="wt-text-body">
                                Public
                            </span>
                            <span class="etsy-icon wt-icon--smaller-xs wt-mr-xs-1 wt-display-none" data-toggle-private-icon=""><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 1A6.5 6.5 0 0 1 18.5 7.5V9H20.5A.5.5 0 0 1 21 9.5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V9.5A.5.5 0 0 1 3.5 9H5.5V7.5A6.5 6.5 0 0 1 12 1M11.5 12A.5.5 0 0 0 11 12.5V17.5A.5.5 0 0 0 11.5 18H12.5A.5.5 0 0 0 13 17.5V12.5A.5.5 0 0 0 12.5 12zM12 3.5A4 4 0 0 0 8 7.5V9H16V7.5A4 4 0 0 0 12 3.5"/></svg></span>
                            <span class="etsy-icon wt-icon--smaller-xs wt-mr-xs-1" data-toggle-public-icon=""><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C17.523 2 23 6.477 23 12S17.523 22 12 22C5.477 22 1 17.523 1 12S5.477 2 12 2M9.948 16C10.444 18.14 11.257 19.606 11.904 19.74L12 19.75C12.66 19.75 13.53 18.247 14.05 16zM4.408 16C5.33 17.448 6.778 18.602 8.658 19.23Q8.437 18.75 8.254 18.236A16 16 0 0 1 7.644 16zM16.354 16C16.191 16.817 15.984 17.57 15.747 18.235Q15.6 18.645 15.43 19.035A9.7 9.7 0 0 0 18.086 17.381C18.57 16.955 18.996 16.49 19.357 16zM3.4 10.5A7.6 7.6 0 0 0 3.4 13.5H7.306Q7.25 12.765 7.25 12 7.251 11.235 7.306 10.5zM9.564 10.5C9.535 10.859 9.512 11.227 9.504 11.602L9.5 12Q9.501 12.771 9.562 13.5H14.439A18.5 18.5 0 0 0 14.439 10.5zM16.694 10.5A21 21 0 0 1 16.694 13.5H20.561Q20.749 12.762 20.75 12 20.748 11.238 20.561 10.5zM8.66 4.769C6.78 5.396 5.33 6.552 4.407 8H7.645C7.809 7.183 8.017 6.43 8.254 5.765 8.376 5.423 8.51 5.088 8.659 4.769M12 4.25C11.34 4.25 10.467 5.753 9.946 8H14.051C13.53 5.753 12.66 4.25 12 4.25M15.429 4.964Q15.6 5.355 15.746 5.764C15.983 6.432 16.191 7.185 16.356 8H19.357A8.8 8.8 0 0 0 18.086 6.62 9.7 9.7 0 0 0 15.429 4.963"/></svg></span>
                        </div>
                    </div>
            </div>
        </div>
    <div data-collection-list-add-footer >
        <div class="wt-overlay__footer">
            <div class="wt-overlay__footer__cancel">
                <button type="button" class="wt-btn wt-btn--transparent wt-btn--transparent-flush-left wt-btn--transparent-flush-right" data-overlay-back>Cancel</button>
            </div>
            <div class="wt-overlay__footer__action">
                <button type="button" class="wt-btn wt-btn--primary" data-add-collection-button disabled="true">
                    Create collection
                </button>
            </div>
        </div>
    </div>
</div>
<div
    class="wt-overlay wt-overlay--alert"
    id="make-public-list-modal"
    data-wt-overlay
    aria-hidden="true"
    role="alertdialog"
    aria-modal="false">
    <div class="wt-overlay__modal" data-overlay-modal>
        <div class="wt-overlay__header">
            <h2 class="wt-text-heading wt-text-center-xs">
                Make your collection public?

            </h2>
        </div>
        <div class="wt-display-flex-xs wt-justify-content-space-between">
            <div>
                <p>
                    Public collections can be seen by the public, including other shoppers, and may show up in recommendations and other places.
                </p>
            </div>
        </div>
        <div class="wt-overlay__footer">
            <div class="wt-overlay__footer__cancel">
                <button type="button" data-selector="cancel-make-public-button" class="wt-btn wt-btn--transparent wt-btn--transparent-flush-left wt-btn--transparent-flush-right" >Cancel</button>
            </div>
            <div class="wt-overlay__footer__action">
                <button type="button" data-selector="make-public-button" class="wt-btn wt-btn--primary" >Make Public</button>
            </div>
        </div>
    </div>
</div>
    </div>
</div>
    </div>
</div>

    
</div>



<div id="listing-page-post-add-to-cart-overlay">
    
</div>

<div class="wt-overlay wt-overlay--peek" id="conditional-sale-interstitial-overlay" aria-hidden="true"
    data-wt-overlay role="dialog" aria-modal="false" aria-label="">
    <div class="wt-overlay__modal" data-overlay-modal>
        <button type="button" class="wt-btn wt-btn--transparent wt-btn--icon wt-overlay__close-icon wt-btn--light" data-wt-overlay-close>
            <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.836 3.768A1 1 0 0 1 19.286 3.73L20.27 4.714A1 1 0 0 1 20.232 6.164L13.742 12 20.232 17.836A1 1 0 0 1 20.27 19.286L19.287 20.27A1 1 0 0 1 17.836 20.232L12 13.742 6.165 20.232A1 1 0 0 1 4.713 20.27L3.73 19.287A1 1 0 0 1 3.768 17.836L10.258 12 3.767 6.165A1 1 0 0 1 3.73 4.714L4.713 3.73A1 1 0 0 1 6.165 3.768L12 10.258z"/></svg></span>
        </button>

        <div data-conditional-sale-content></div>
        <div data-conditional-sale-loading class="wt-width-full wt-height-full wt-z-index-3">
            
    <div data-clg-id="WtSpinner" class="wt-spinner wt-spinner--02" aria-live="assertive" >
        <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle fill="transparent" cx="24" cy="24" r="21"/></svg></span>
        Loading
    </div>

        </div>
        <div data-conditional-sale-load-failure>
            <div data-clg-id="WtBanner" class="wt-banner wt-banner--warning-01" id="etsywebtoolkitbannerswtbanner6b2d94eca0806" data-prop-id="etsywebtoolkitbannerswtbanner6b2d94eca0806" data-prop-type="static" data-prop-style-type="warning-01" data-prop-is-open="true"  data-wt-neu-rendered>
    <div data-clg-id="WtBannerContent" class="wt-banner__layout">
    <div class="wt-display-flex-xs wt-align-items-center">
        <div class="wt-banner__icon-frame wt-hide-xs wt-show-sm ">
            <span class="etsy-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1A2 2 0 0 1 13.996 3.128C13.976 3.432 14.143 3.746 14.435 3.833 18.037 4.908 20.33 8.678 19.37 12.517A2.17 2.17 0 0 0 20.273 14.849L20.49 14.994A3.39 3.39 0 0 1 22 17.814V18.5A.5.5 0 0 1 21.5 19H15.464A3.5 3.5 0 0 1 8.536 19H2.5A.5.5 0 0 1 2 18.5V17.814A3.39 3.39 0 0 1 3.51 14.994L3.728 14.85A2.17 2.17 0 0 0 4.628 12.517C3.67 8.678 5.963 4.908 9.565 3.833 9.856 3.746 10.024 3.432 10.004 3.128A2 2 0 0 1 12 1"/></svg></span>
        </div>
        <div>
            <div >
                <p class="wt-banner__title">
                    There was a problem loading the content
                </p>
            </div>
        </div>
    </div>
    <div class="wt-banner__buttons">
        <button data-clg-id="WtButton" class="wt-btn wt-btn--primary wt-btn--small" data-wt-banner-cta-button="" type="button">
    Try again
</button>

    </div>
</div>
</div>
        </div>

    </div>
</div>

<div id="footer" class="content-wrap-inner-blank-noborder"></div>

<div id="ad-1"></div>
    </div>

</div>
        </main>

        <div id="collage-footer" class="site-footer chrome-footer chrome-footer--ehi  ">
    <footer>
            <div class="wt-sem-p-page-margin wt-overflow-hidden wt-body-max-width">
                <div class="wt-grid wt-flex-sem-gap-page-margin wt-position-relative">
                    <div class="wt-grid__item-xs-12">
                        <div class="chrome-footer__heading">
                                <h2 class="wt-show-xl wt-text-heading-large">We&rsquo;re on a mission to keep commerce human.</h2>
                            <clg-logo name="etsysquare_fillcolor" class="wt-hide-xl"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><path fill="#F1641E" d="M0 0H90V90H0z"/><path d="M70.845 64.349C73.838 64.349 76.291 63.352 77.903 61.473 79.553 59.518 80.09 57.56 80.09 53.571V37.233C80.09 36.503 79.515 36.351 78.938 36.465 77.326 36.811 75.869 37.078 74.028 37.271 73.53 37.31 73.337 37.655 73.337 38.001S73.568 38.731 74.296 38.769C75.869 38.845 76.482 39.343 76.482 40.609V49.125C76.482 51.578 74.296 53.764 71.88 53.764 69.694 53.764 68.427 52.307 68.427 49.315V37.195C68.428 36.465 67.892 36.351 67.277 36.465 65.704 36.773 64.322 37.078 62.636 37.271 62.06 37.31 61.868 37.655 61.868 38.001S62.097 38.731 62.827 38.769C64.245 38.845 64.82 39.343 64.82 40.609V49.97C64.82 54.148 67.235 56.028 70.84 56.028 73.066 56.03 75.405 54.764 76.48 52.425V55.57C76.48 58.025 75.98 59.597 74.985 60.786 73.95 62.015 72.607 62.704 70.88 62.704 68.847 62.704 67.736 61.974 67.736 60.9 67.736 60.555 67.85 60.171 67.85 59.635 67.85 58.638 67.16 57.755 66.086 57.755 64.743 57.756 64.093 58.792 64.093 59.982 64.093 62.053 66.355 64.354 70.843 64.354M53.856 56.027C58.23 56.027 60.952 53.342 60.952 50.083S58.766 45.633 54.894 44.329C51.863 43.294 50.866 42.336 50.866 40.953 50.866 39.42 52.018 38.115 54.164 38.115 56.119 38.115 57.578 38.998 58.382 40.838L58.766 41.721C59.15 42.603 60.223 42.412 60.108 41.53L59.724 38.385C59.648 37.848 59.495 37.617 59.033 37.426 57.576 36.776 56.04 36.468 54.355 36.468 50.175 36.468 47.757 39.038 47.757 42.22 47.757 44.906 49.252 46.518 53.356 47.858 56.539 48.893 57.843 49.738 57.843 51.35S56.501 54.341 53.968 54.341C51.744 54.341 50.44 53.421 49.443 51.35L48.868 50.159C48.522 49.43 47.45 49.623 47.602 50.581L48.138 54.034C48.215 54.532 48.408 54.684 48.83 54.878 50.442 55.646 51.784 56.03 53.854 56.03M40.74 55.95C43.348 55.95 44.996 54.57 45.763 52.385 46.034 51.54 45.114 51.04 44.613 51.886 43.92 53.037 42.886 53.536 41.812 53.536 41.083 53.536 40.47 53.304 40.049 52.806 39.588 52.269 39.435 51.387 39.435 50.312V38.69L44.574 38.728C45.148 38.728 45.38 38.192 45.38 37.731 45.38 37.234 45.11 36.811 44.497 36.811L39.435 36.85V33.936C39.435 33.436 39.128 33.206 38.744 33.206 38.474 33.206 38.207 33.32 37.976 33.666 36.634 35.66 35.636 36.466 33.641 37.271 33.257 37.424 33.028 37.693 33.028 38.04 33.028 38.423 33.222 38.69 33.796 38.69H35.83V50.772C35.83 52.46 36.29 53.686 37.134 54.606S39.206 55.95 40.74 55.95M15.887 41.337V31.44C15.887 30.905 16.116 30.674 16.693 30.674H24.709C27.05 30.674 28.045 31.324 28.775 33.32L29.657 35.815C30.003 36.81 31.19 36.659 31.19 35.7L31.114 29.524C31.114 29.026 30.806 28.833 30.384 28.833H8.6C7.908 28.833 7.718 29.217 7.718 29.6S7.908 30.368 8.562 30.407C11.247 30.636 11.707 31.174 11.707 33.667V51.193C11.707 53.38 11.247 53.879 8.714 54.108 8.102 54.146 7.908 54.53 7.908 54.914S8.102 55.68 8.753 55.68H30.768C31.19 55.682 31.498 55.492 31.498 54.99L31.574 48.814C31.574 47.856 30.384 47.741 30.079 48.7L29.273 51.194C28.622 53.266 27.508 53.879 25.169 53.879H18.495C16.423 53.879 15.887 53.342 15.887 51.539V43.14H20.873C22.866 43.14 23.519 43.676 24.17 45.593L24.707 47.164C25.014 48.084 26.278 48.123 26.242 47.05 26.166 43.98 26.128 40.376 26.204 37.307 26.242 36.234 25.014 36.272 24.71 37.193L24.173 38.766C23.48 40.722 22.945 41.336 20.875 41.336H15.887" fill="#FAF6F3"/></svg>
</template></clg-logo>
                        </div>
                    </div>

                    <div class="wt-grid__item-xs-12 wt-grid__item-tv-10">
                        <nav aria-label="Footer" data-footer-extra-links>
    <div class="wt-grid" >
        <div class="chrome-footer__extra-links-group wt-grid__item-lg-3 wt-grid__item-xl-2">
    <h3 class="wt-hide-xs wt-show-lg wt-text-title-01 wt-mb-xs-2 wt-text-left-xs wt-pr-xs-1">
        Shop
    </h3>

    <button type="button" class="wt-hide-lg wt-content-toggle--btn wt-width-full wt-btn wt-btn--transparent wt-content-toggle--with-icon wt-content-toggle--flush"
            data-wt-content-toggle
            aria-controls="footer-extra-links-shop"
            aria-expanded="false"
            >
        <span class="wt-text-title-01 wt-text-left-xs wt-flex-xs-auto wt-width-full">
            Shop
        </span>
        <span class="wt-content-toggle--btn__icon"></span>
    </button>

    <div id="footer-extra-links-shop" class="wt-content-toggle__body" aria-hidden="false" >
        <ul class="wt-list-unstyled wt-text-left-xs wt-pl-sm-0 wt-pr-xs-1">
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/giftcards?ref=ftr"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/giftcards?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Gift cards
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/registry?ref=ftr"
                            no-underline
                            id='collage-footer__registry-link'
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/registry?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Etsy Registry
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/categories"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/categories"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Sitemap
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="/blog/en/?ref=ftr"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="/blog/en/?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Etsy blog
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/uk/?locale_override=GBP%7Cen-GB%7CGB"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/uk/?locale_override=GBP%7Cen-GB%7CGB"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Etsy United Kingdom
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/de/?locale_override=EUR%7Cde%7CDE"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/de/?locale_override=EUR%7Cde%7CDE"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Etsy Germany
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/ca/?locale_override=CAD%7Cen-US%7CCA"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/ca/?locale_override=CAD%7Cen-US%7CCA"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Etsy Canada
                        </clg-text-link>
                    </li>
        </ul>
    </div>

    
</div>
        <div class="chrome-footer__extra-links-group wt-grid__item-lg-3 wt-grid__item-xl-2">
    <h3 class="wt-hide-xs wt-show-lg wt-text-title-01 wt-mb-xs-2 wt-text-left-xs wt-pr-xs-1">
        Sell
    </h3>

    <button type="button" class="wt-hide-lg wt-content-toggle--btn wt-width-full wt-btn wt-btn--transparent wt-content-toggle--with-icon wt-content-toggle--flush"
            data-wt-content-toggle
            aria-controls="footer-extra-links-sell"
            aria-expanded="false"
            >
        <span class="wt-text-title-01 wt-text-left-xs wt-flex-xs-auto wt-width-full">
            Sell
        </span>
        <span class="wt-content-toggle--btn__icon"></span>
    </button>

    <div id="footer-extra-links-sell" class="wt-content-toggle__body" aria-hidden="false" >
        <ul class="wt-list-unstyled wt-text-left-xs wt-pl-sm-0 wt-pr-xs-1">
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/sell?ref=ftr"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/sell?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Sell on Etsy
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://community.etsy.com/pages/etsy-teams/"
                            no-underline
                            id='collage-footer__community-teams-link'
                                rel="nofollow"
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://community.etsy.com/pages/etsy-teams/"   rel="nofollow">

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Teams
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://community.etsy.com/feed/"
                            no-underline
                            id='collage-footer__community-forums-link'
                                rel="nofollow"
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://community.etsy.com/feed/"   rel="nofollow">

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Forums
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/affiliates?ref=ftr"
                            no-underline
                            
                                rel="nofollow"
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/affiliates?ref=ftr"   rel="nofollow">

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Affiliates & Creators
                        </clg-text-link>
                    </li>
        </ul>
    </div>

    
</div>
        <div class="chrome-footer__extra-links-group wt-grid__item-lg-3 wt-grid__item-xl-2">
    <h3 class="wt-hide-xs wt-show-lg wt-text-title-01 wt-mb-xs-2 wt-text-left-xs wt-pr-xs-1">
        About
    </h3>

    <button type="button" class="wt-hide-lg wt-content-toggle--btn wt-width-full wt-btn wt-btn--transparent wt-content-toggle--with-icon wt-content-toggle--flush"
            data-wt-content-toggle
            aria-controls="footer-extra-links-about"
            aria-expanded="false"
            >
        <span class="wt-text-title-01 wt-text-left-xs wt-flex-xs-auto wt-width-full">
            About
        </span>
        <span class="wt-content-toggle--btn__icon"></span>
    </button>

    <div id="footer-extra-links-about" class="wt-content-toggle__body" aria-hidden="false" >
        <ul class="wt-list-unstyled wt-text-left-xs wt-pl-sm-0 wt-pr-xs-1">
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/about?ref=ftr"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/about?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Etsy, Inc.
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/legal?ref=ftr"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/legal?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Policies
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://investors.etsy.com"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://investors.etsy.com"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Investors
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/careers?ref=ftr"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/careers?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Careers
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/press?ref=ftr"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/press?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Press
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://action.etsy.com/"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://action.etsy.com/"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Impact
                        </clg-text-link>
                    </li>
        </ul>
    </div>

    
</div>
        <div class="chrome-footer__extra-links-group wt-grid__item-lg-3 wt-grid__item-xl-2">
    <h3 class="wt-hide-xs wt-show-lg wt-text-title-01 wt-mb-xs-2 wt-text-left-xs wt-pr-xs-1">
        Help
    </h3>

    <button type="button" class="wt-hide-lg wt-content-toggle--btn wt-width-full wt-btn wt-btn--transparent wt-content-toggle--with-icon wt-content-toggle--flush"
            data-wt-content-toggle
            aria-controls="footer-extra-links-help"
            aria-expanded="false"
            >
        <span class="wt-text-title-01 wt-text-left-xs wt-flex-xs-auto wt-width-full">
            Help
        </span>
        <span class="wt-content-toggle--btn__icon"></span>
    </button>

    <div id="footer-extra-links-help" class="wt-content-toggle__body" aria-hidden="false" >
        <ul class="wt-list-unstyled wt-text-left-xs wt-pl-sm-0 wt-pr-xs-1">
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="https://www.etsy.com/help?ref=ftr"
                            no-underline
                            
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="https://www.etsy.com/help?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Help Center
                        </clg-text-link>
                    </li>
                    <li class="wt-pt-xs-1 wt-pb-xs-2 wt-pb-md-1 wt-display-block wt-width-full">
                        <clg-text-link
                            href="#"
                            no-underline
                            data-gdpr-privacy-settings-trigger
                        ><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="#"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                            Privacy settings
                        </clg-text-link>
                    </li>
        </ul>
    </div>

    
</div>
    </div>
</nav>
                    </div>

                    <div class="wt-grid__item-xs-12">
                        <div class="wt-grid wt-flex-grid-gap-xs-100">
                            <div class="wt-grid__item-xs-12">
                                <ul class="wt-list-inline wt-display-flex-xs wt-flex-grid-gap-xs-200 wt-mb-sm-0 wt-pl-xs-0 wt-pr-xs-0 wt-pl-sm-0 wt-pr-sm-0" aria-label="Download the Etsy App" data-footer-app-link>
        <li>
            <a class="app-store-badge app-store-badge-apple" href="https://etsy.app.link/d7nDUdp49V" rel="nofollow">
                App Store
            </a>
        </li>
        <li>
            <a class="app-store-badge app-store-badge-google" href="https://etsy.app.link/d7nDUdp49V" rel="nofollow">
                Google Play
            </a>
        </li>
</ul>
                            </div>
                            <div class="wt-grid__item-xs-12 wt-hide-xl">
                                <div class="chrome-footer__social-links wt-display-flex-xs wt-flex-grid-gap-xs-200">
        <a href="/social-tracking?network=instagram"
            rel="nofollow noopener noreferrer"
                target="_blank"
        >
            <clg-logo name="instagram" label="Instagram"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 5.447C14.136 5.447 14.389 5.455 15.233 5.494 16.013 5.53 16.437 5.66 16.718 5.769 17.091 5.914 17.358 6.087 17.638 6.367S18.091 6.913 18.236 7.287C18.346 7.569 18.476 7.993 18.511 8.772 18.549 9.616 18.558 9.869 18.558 12.005S18.55 14.394 18.511 15.238C18.475 16.018 18.345 16.442 18.236 16.723A2.5 2.5 0 0 1 17.638 17.643C17.358 17.923 17.092 18.096 16.718 18.241 16.436 18.351 16.012 18.481 15.233 18.516 14.39 18.554 14.137 18.563 12 18.563S9.611 18.555 8.767 18.516C7.987 18.48 7.563 18.35 7.282 18.241A2.5 2.5 0 0 1 6.362 17.643 2.5 2.5 0 0 1 5.764 16.723C5.654 16.441 5.524 16.017 5.489 15.238 5.451 14.394 5.442 14.141 5.442 12.005S5.45 9.616 5.488 8.773C5.524 7.993 5.654 7.569 5.763 7.288A2.5 2.5 0 0 1 6.361 6.368C6.641 6.088 6.907 5.915 7.281 5.77 7.563 5.66 7.987 5.53 8.766 5.495 9.611 5.455 9.864 5.447 12 5.447M12 4.005C9.827 4.005 9.555 4.014 8.702 4.053 7.85 4.092 7.269 4.227 6.76 4.425A3.9 3.9 0 0 0 5.343 5.348 3.9 3.9 0 0 0 4.42 6.765C4.222 7.274 4.087 7.855 4.048 8.707 4.009 9.56 4 9.833 4 12.005S4.009 14.45 4.048 15.303C4.087 16.155 4.222 16.736 4.42 17.245 4.624 17.771 4.898 18.217 5.343 18.662S6.234 19.38 6.76 19.585C7.269 19.783 7.85 19.918 8.702 19.957 9.555 19.996 9.828 20.005 12 20.005S14.445 19.996 15.298 19.957C16.15 19.918 16.731 19.783 17.24 19.585A3.9 3.9 0 0 0 18.657 18.662C19.102 18.217 19.375 17.771 19.58 17.245 19.778 16.736 19.913 16.155 19.952 15.303 19.991 14.45 20 14.178 20 12.005S19.991 9.56 19.952 8.707C19.913 7.855 19.778 7.274 19.58 6.765A3.9 3.9 0 0 0 18.657 5.348 3.9 3.9 0 0 0 17.24 4.425C16.731 4.227 16.15 4.092 15.298 4.053 14.445 4.014 14.173 4.005 12 4.005"/><path d="M12 7.897A4.108 4.108 0 1 0 12 16.112 4.108 4.108 0 0 0 12 7.897M12 14.672A2.667 2.667 0 1 1 12 9.338 2.667 2.667 0 0 1 12 14.672M16.27 8.695A.96.96 0 1 0 16.27 6.775.96.96 0 0 0 16.27 8.695"/></svg>
</template></clg-logo>
        </a>
        <a href="/social-tracking?network=facebook"
            rel="nofollow noopener noreferrer"
                target="_blank"
        >
            <clg-logo name="facebook" label="Facebook"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21 12A9 9 0 1 0 9.826 20.735V14.75H7.97V12H9.826V10.815C9.826 7.752 11.212 6.332 14.219 6.332 14.79 6.332 15.775 6.444 16.177 6.555V9.048A12 12 0 0 0 15.136 9.015C13.661 9.015 13.091 9.574 13.091 11.027V12H16.03L15.524 14.75H13.091V20.934A9 9 0 0 0 21 12"/></svg>
</template></clg-logo>
        </a>
        <a href="/social-tracking?network=pinterest"
            rel="nofollow noopener noreferrer"
                target="_blank"
        >
            <clg-logo name="pinterest" label="Pinterest"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 3A9 9 0 0 0 8.72 20.384C8.64 19.672 8.57 18.577 8.75 17.799 8.914 17.096 9.806 13.324 9.806 13.324S9.536 12.784 9.536 11.988C9.536 10.736 10.262 9.801 11.166 9.801 11.934 9.801 12.306 10.378 12.306 11.069 12.306 11.842 11.813 12.997 11.56 14.067 11.348 14.963 12.01 15.693 12.893 15.693 14.493 15.693 15.723 14.006 15.723 11.573 15.723 9.417 14.173 7.91 11.963 7.91 9.403 7.91 7.899 9.832 7.899 11.817 7.899 12.59 8.196 13.42 8.569 13.871A.27.27 0 0 1 8.629 14.131C8.562 14.414 8.409 15.026 8.379 15.151 8.341 15.316 8.249 15.351 8.079 15.271 6.955 14.748 6.252 13.104 6.252 11.784 6.252 8.944 8.315 6.338 12.199 6.338 15.321 6.338 17.747 8.563 17.747 11.536 17.747 14.638 15.791 17.134 13.077 17.134 12.165 17.134 11.307 16.66 11.014 16.101L10.454 18.241C10.25 19.021 9.701 20.001 9.334 20.599A9 9 0 1 0 11.999 3.001"/></svg>
</template></clg-logo>
        </a>
        <a href="/social-tracking?network=youtube"
            rel="nofollow noopener noreferrer"
                target="_blank"
        >
            <clg-logo name="youtube" label="YouTube"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 12C20 17.664 20 17.664 12 17.664S4 17.664 4 12 4 6.336 12 6.336 20 6.333 20 12M15 12 10 9V15z"/></svg>
</template></clg-logo>
        </a>
</div>
                            </div>
                        </div>
                    </div>

                        <div class="chrome-footer__illustration wt-show-xl">
                            <clg-feature-illustration name="shopping" label="Illustration of two people looking at a framed abstract artwork" size="large" not-padded><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><img
	class="clg-illustration__light"
	src="/assets/type/etsy-icon/clg/feature-illustrations/shopping.svg"
	alt="Illustration of two people looking at a framed abstract artwork"
	loading="lazy"
/>
<img
	class="clg-illustration__dark"
	src="/assets/type/etsy-icon/clg/feature-illustrations/shopping_darkmode.svg"
	alt="Illustration of two people looking at a framed abstract artwork"
	loading="lazy"
/>
</template></clg-feature-illustration>
                        </div>
                </div>
            </div>

        <div class="chrome-footer__final-container">
            <div class="wt-sem-p-page-margin wt-pal-grid-pt-xs-200 wt-pal-grid-pb-xs-200 wt-body-max-width">
                <div class="wt-grid wt-flex-grid-gap-xs-100 wt-flex-grid-gap-lg-0">
                    <div class="wt-grid__item-lg-4">
                        <div class="wt-display-flex-sm wt-align-items-center wt-flex-grid-gap-md-400">
                                <a id="locale-picker-trigger" class="wt-btn wt-btn--transparent wt-btn--transparent-flush-left wt-btn--transparent-flush-right  wt-btn--light  wt-btn--small" aria-label="Update your settings Peru English (US) $ (USD)"
    href="https://www.etsy.com/your/account/locale_preferences?from_page=https%3A%2F%2Fwww.etsy.com%2Flisting%2F4570646531%2Fwoodworker-gift-t-shirt-carpenter-diy%3Fls%3Ds%26ga_order%3Dmost_relevant%26ga_search_type%3Dall%26ga_view_type%3Dgallery%26ga_search_query%3Dshirt%2Bgifts%26ref%3Dsr_gallery-1-9%26sr_prefetch%3D1%26pf_from%3Dsearch%26pro%3D1%26bes%3D1%26sts%3D1%26content_source%3Ddd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%25253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788%26organic_search_click%3D1%26logging_key%3Ddd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788" data-aria-controls="wt-locale-picker-overlay"
>
    <span class="wt-display-inline-block wt-nudge-t-2 wt-vertical-align-middle">    <span class="etsy-icon locale-icon-svg-default wt-display-block wt-text-white&#10;                    wt-icon--smaller-xs wt-nudge-b-2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C17.523 2 23 6.477 23 12S17.523 22 12 22C5.477 22 1 17.523 1 12S5.477 2 12 2M9.948 16C10.444 18.14 11.257 19.606 11.904 19.74L12 19.75C12.66 19.75 13.53 18.247 14.05 16zM4.408 16C5.33 17.448 6.778 18.602 8.658 19.23Q8.437 18.75 8.254 18.236A16 16 0 0 1 7.644 16zM16.354 16C16.191 16.817 15.984 17.57 15.747 18.235Q15.6 18.645 15.43 19.035A9.7 9.7 0 0 0 18.086 17.381C18.57 16.955 18.996 16.49 19.357 16zM3.4 10.5A7.6 7.6 0 0 0 3.4 13.5H7.306Q7.25 12.765 7.25 12 7.251 11.235 7.306 10.5zM9.564 10.5C9.535 10.859 9.512 11.227 9.504 11.602L9.5 12Q9.501 12.771 9.562 13.5H14.439A18.5 18.5 0 0 0 14.439 10.5zM16.694 10.5A21 21 0 0 1 16.694 13.5H20.561Q20.749 12.762 20.75 12 20.748 11.238 20.561 10.5zM8.66 4.769C6.78 5.396 5.33 6.552 4.407 8H7.645C7.809 7.183 8.017 6.43 8.254 5.765 8.376 5.423 8.51 5.088 8.659 4.769M12 4.25C11.34 4.25 10.467 5.753 9.946 8H14.051C13.53 5.753 12.66 4.25 12 4.25M15.429 4.964Q15.6 5.355 15.746 5.764C15.983 6.432 16.191 7.185 16.356 8H19.357A8.8 8.8 0 0 0 18.086 6.62 9.7 9.7 0 0 0 15.429 4.963"/></svg></span>
</span>
    <span class="wt-display-inline-block wt-vertical-align-middle">&nbsp Peru</span>
</a>

                                <div class="wt-show-xl">
                                    <div class="chrome-footer__social-links wt-display-flex-xs wt-flex-grid-gap-xs-200">
        <a href="/social-tracking?network=instagram"
            rel="nofollow noopener noreferrer"
                target="_blank"
        >
            <clg-logo name="instagram" label="Instagram"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 5.447C14.136 5.447 14.389 5.455 15.233 5.494 16.013 5.53 16.437 5.66 16.718 5.769 17.091 5.914 17.358 6.087 17.638 6.367S18.091 6.913 18.236 7.287C18.346 7.569 18.476 7.993 18.511 8.772 18.549 9.616 18.558 9.869 18.558 12.005S18.55 14.394 18.511 15.238C18.475 16.018 18.345 16.442 18.236 16.723A2.5 2.5 0 0 1 17.638 17.643C17.358 17.923 17.092 18.096 16.718 18.241 16.436 18.351 16.012 18.481 15.233 18.516 14.39 18.554 14.137 18.563 12 18.563S9.611 18.555 8.767 18.516C7.987 18.48 7.563 18.35 7.282 18.241A2.5 2.5 0 0 1 6.362 17.643 2.5 2.5 0 0 1 5.764 16.723C5.654 16.441 5.524 16.017 5.489 15.238 5.451 14.394 5.442 14.141 5.442 12.005S5.45 9.616 5.488 8.773C5.524 7.993 5.654 7.569 5.763 7.288A2.5 2.5 0 0 1 6.361 6.368C6.641 6.088 6.907 5.915 7.281 5.77 7.563 5.66 7.987 5.53 8.766 5.495 9.611 5.455 9.864 5.447 12 5.447M12 4.005C9.827 4.005 9.555 4.014 8.702 4.053 7.85 4.092 7.269 4.227 6.76 4.425A3.9 3.9 0 0 0 5.343 5.348 3.9 3.9 0 0 0 4.42 6.765C4.222 7.274 4.087 7.855 4.048 8.707 4.009 9.56 4 9.833 4 12.005S4.009 14.45 4.048 15.303C4.087 16.155 4.222 16.736 4.42 17.245 4.624 17.771 4.898 18.217 5.343 18.662S6.234 19.38 6.76 19.585C7.269 19.783 7.85 19.918 8.702 19.957 9.555 19.996 9.828 20.005 12 20.005S14.445 19.996 15.298 19.957C16.15 19.918 16.731 19.783 17.24 19.585A3.9 3.9 0 0 0 18.657 18.662C19.102 18.217 19.375 17.771 19.58 17.245 19.778 16.736 19.913 16.155 19.952 15.303 19.991 14.45 20 14.178 20 12.005S19.991 9.56 19.952 8.707C19.913 7.855 19.778 7.274 19.58 6.765A3.9 3.9 0 0 0 18.657 5.348 3.9 3.9 0 0 0 17.24 4.425C16.731 4.227 16.15 4.092 15.298 4.053 14.445 4.014 14.173 4.005 12 4.005"/><path d="M12 7.897A4.108 4.108 0 1 0 12 16.112 4.108 4.108 0 0 0 12 7.897M12 14.672A2.667 2.667 0 1 1 12 9.338 2.667 2.667 0 0 1 12 14.672M16.27 8.695A.96.96 0 1 0 16.27 6.775.96.96 0 0 0 16.27 8.695"/></svg>
</template></clg-logo>
        </a>
        <a href="/social-tracking?network=facebook"
            rel="nofollow noopener noreferrer"
                target="_blank"
        >
            <clg-logo name="facebook" label="Facebook"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21 12A9 9 0 1 0 9.826 20.735V14.75H7.97V12H9.826V10.815C9.826 7.752 11.212 6.332 14.219 6.332 14.79 6.332 15.775 6.444 16.177 6.555V9.048A12 12 0 0 0 15.136 9.015C13.661 9.015 13.091 9.574 13.091 11.027V12H16.03L15.524 14.75H13.091V20.934A9 9 0 0 0 21 12"/></svg>
</template></clg-logo>
        </a>
        <a href="/social-tracking?network=pinterest"
            rel="nofollow noopener noreferrer"
                target="_blank"
        >
            <clg-logo name="pinterest" label="Pinterest"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 3A9 9 0 0 0 8.72 20.384C8.64 19.672 8.57 18.577 8.75 17.799 8.914 17.096 9.806 13.324 9.806 13.324S9.536 12.784 9.536 11.988C9.536 10.736 10.262 9.801 11.166 9.801 11.934 9.801 12.306 10.378 12.306 11.069 12.306 11.842 11.813 12.997 11.56 14.067 11.348 14.963 12.01 15.693 12.893 15.693 14.493 15.693 15.723 14.006 15.723 11.573 15.723 9.417 14.173 7.91 11.963 7.91 9.403 7.91 7.899 9.832 7.899 11.817 7.899 12.59 8.196 13.42 8.569 13.871A.27.27 0 0 1 8.629 14.131C8.562 14.414 8.409 15.026 8.379 15.151 8.341 15.316 8.249 15.351 8.079 15.271 6.955 14.748 6.252 13.104 6.252 11.784 6.252 8.944 8.315 6.338 12.199 6.338 15.321 6.338 17.747 8.563 17.747 11.536 17.747 14.638 15.791 17.134 13.077 17.134 12.165 17.134 11.307 16.66 11.014 16.101L10.454 18.241C10.25 19.021 9.701 20.001 9.334 20.599A9 9 0 1 0 11.999 3.001"/></svg>
</template></clg-logo>
        </a>
        <a href="/social-tracking?network=youtube"
            rel="nofollow noopener noreferrer"
                target="_blank"
        >
            <clg-logo name="youtube" label="YouTube"><template shadowrootmode="open"><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20 12C20 17.664 20 17.664 12 17.664S4 17.664 4 12 4 6.336 12 6.336 20 6.333 20 12M15 12 10 9V15z"/></svg>
</template></clg-logo>
        </a>
</div>
                                </div>
                        </div>
                    </div>
                    <div class="wt-grid__item-lg-8">
                            <div class="chrome-footer__bottom-links wt-display-flex-xs wt-flex-direction-column-xs wt-flex-direction-row-lg wt-flex-grid-gap-xs-100 wt-flex-grid-gap-lg-200 wt-height-full">
                                <span>
                                    &copy; 2026 Etsy, Inc.
                                </span>

                                <div class="wt-display-flex-xs wt-flex-direction-column-xs wt-flex-direction-row-lg wt-flex-grid-gap-xs-100 wt-flex-grid-gap-lg-200">
                                    <div class="wt-display-flex-xs wt-flex-grid-gap-xs-200">
                                        <clg-text-link href="/legal/terms-of-use?ref=ftr" no-underline><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="/legal/terms-of-use?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                                            Terms of Use
                                        </clg-text-link>

                                        <clg-text-link href="/legal/privacy/?ref=ftr" no-underline><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="/legal/privacy/?ref=ftr"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                                            Privacy
                                        </clg-text-link>

                                    </div>

                                    <div class="wt-display-flex-xs wt-flex-grid-gap-xs-200">
                                        <clg-text-link href="/legal/policy/cookies-tracking-technologies/44797645975?ref=ftr#marketing-services" no-underline><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="/legal/policy/cookies-tracking-technologies/44797645975?ref=ftr#marketing-services"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                                            Interest-based ads
                                        </clg-text-link>

                                        <clg-text-link href="/search/shops" no-underline><template shadowrootmode="open" shadowrootdelegatesfocus><link rel="stylesheet" href="https://www.etsy.com/ac/sasquatch/css/collage/shadow.7509167b8800cf.css" type="text/css" crossorigin="anonymous"/><a class="clg-text-link" x-on:click="CLICK" href="/search/shops"   >

    <slot name="icon" x-on:slotchange="ICON_CHANGE"></slot>
    <slot></slot>
    <span class="clg-screen-reader-only clg-text-link__new-tab-text">Opens a new tab</span>
</a>

</template>
                                            Local Shops
                                        </clg-text-link>

                                        <div class="chrome-footer__regions">
                                            <button aria-controls="country-picker" style-type="primary" class="wt-text-link">
                                                Regions
                                            </button>
                                            <div data-clg-id="WtOverlay" class="wt-overlay wt-overlay--large wt-overlay--has-close-icon" id="country-picker" aria-hidden="true" aria-modal="false" role="dialog" aria-label="Regions Etsy does business in" data-wt-overlay>
    <div class="wt-overlay__modal" data-overlay-modal>
            <button type="button" class="wt-btn wt-btn--transparent wt-btn--icon wt-overlay__close-icon wt-btn--light"  aria-label="Close" data-wt-overlay-close>
                <span class="wt-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.836 3.768A1 1 0 0 1 19.286 3.73L20.27 4.714A1 1 0 0 1 20.232 6.164L13.742 12 20.232 17.836A1 1 0 0 1 20.27 19.286L19.287 20.27A1 1 0 0 1 17.836 20.232L12 13.742 6.165 20.232A1 1 0 0 1 4.713 20.27L3.73 19.287A1 1 0 0 1 3.768 17.836L10.258 12 3.767 6.165A1 1 0 0 1 3.73 4.714L4.713 3.73A1 1 0 0 1 6.165 3.768L12 10.258z"/></svg></span>
            </button>
        <div data-clg-id="WtOverlayHeader" class="wt-overlay__header" >
            <p class="wt-text-heading">Regions Etsy does business in:</p>

</div>
    <div class="wt-display-flex-md wt-pt-xs-1 wt-pt-md-1 wt-text-body-01">
        <div class="wt-flex-basis-sm-full wt-flex-basis-md-auto wt-flex-wrap">
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/au/?locale_override=AUD%7Cen-GB%7CAU">Australia</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/at/?locale_override=EUR%7Cde%7CAT">Austria</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/be/?locale_override=EUR%7Cnl%7CBE">Belgium</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/ca/?locale_override=CAD%7Cen-GB%7CCA">Canada</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/ca-fr/?locale_override=CAD%7Cfr%7CCA">Canada (French)</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/dk-en/?locale_override=DKK%7Cen-GB%7CDK">Denmark</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/fi-en/?locale_override=EUR%7Cen-US%7CFI">Finland</a>
                </div>
        </div>
        <div class="wt-flex-basis-sm-full wt-flex-basis-md-auto wt-flex-wrap">
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/fr/?locale_override=EUR%7Cfr%7CFR">France</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/de/?locale_override=EUR%7Cde%7CDE">Germany</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/hk-en/?locale_override=HKD%7Cen-GB%7CHK">Hong Kong</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/in-en/?locale_override=INR%7Cen-IN%7CIN">India</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/ie/?locale_override=EUR%7Cen-GB%7CIE">Ireland</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/il-en/?locale_override=ILS%7Cen-GB%7CIL">Israel</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/it/?locale_override=EUR%7Cit%7CIT">Italy</a>
                </div>
        </div>
        <div class="wt-flex-basis-sm-full wt-flex-basis-md-auto wt-flex-wrap">
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/jp/?locale_override=JPY%7Cja%7CJP">Japan</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/mx/?locale_override=MXN%7Ces%7CMX">Mexico</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/nz/?locale_override=NZD%7Cen-GB%7CNZ">New Zealand</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/no-en/?locale_override=NOK%7Cen-GB%7CNO">Norway</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/pl/?locale_override=PLN%7Cpl%7CPL">Poland</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/pt/?locale_override=EUR%7Cpt%7CPT">Portugal</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4 country-picker-col-space">
                    <a href="https://www.etsy.com/sg-en/?locale_override=SGD%7Cen-GB%7CSG">Singapore</a>
                </div>
        </div>
        <div class="wt-flex-basis-sm-full wt-flex-basis-md-auto wt-flex-wrap">
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4">
                    <a href="https://www.etsy.com/es/?locale_override=EUR%7Ces%7CES">Spain</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4">
                    <a href="https://www.etsy.com/se/?locale_override=SEK%7Csv%7CSE">Sweden</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4">
                    <a href="https://www.etsy.com/ch/?locale_override=CHF%7Cde%7CCH">Switzerland</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4">
                    <a href="https://www.etsy.com/nl/?locale_override=EUR%7Cnl%7CNL">The Netherlands</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4">
                    <a href="https://www.etsy.com/uk/?locale_override=GBP%7Cen-GB%7CGB">United Kingdom</a>
                </div>
                <div class="wt-pt-xs-1 wt-pb-xs-1 wt-pl-xs-0 wt-pr-xs-0 wt-mb-md-5 wt-mb-xs-4">
                    <a href="https://www.etsy.com/?locale_override=USD%7Cen-US%7CUS">United States</a>
                </div>
        </div>
    </div>


        <div data-clg-id="WtOverlayFooter" class="wt-overlay__footer wt-justify-content-flex-end wt-pt-xs-2 wt-pt-sm-2 wt-pb-sm-0 wt-pt-md-2 wt-height-full" >
            <div data-clg-id="WtOverlayFooterButton" class="wt-overlay__footer__action">
    <button data-clg-id="WtButton" class="wt-btn wt-btn--filled wt-pt-xs-0 wt-pb-xs-0 wt-mb-xs-0" data-wt-overlay-close="true">
                Got it

</button>
</div>
        </div>

    </div>
</div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                    </div>
                </div>
            </div>
        </div>

        

        <div data-wt-overlay aria-hidden="true" role="dialog" aria-labelledby="wt-locale-picker-overlay-title" data-overlay-transition="1" id="wt-locale-picker-overlay" class="v2-locale-picker-overlay wt-overlay">
    <div class="wt-overlay__modal wt-text-left-xs" data-overlay-modal>
        <div class="wt-overlay__header">
            <h2 class="wt-text-title-large" id="wt-locale-picker-overlay-title">Update your settings</h2>
        </div>

        <form method="post"
            action="" onsubmit="return false"
            
        >

            

            <input type="hidden" name="region_code" value=""/>

            <p class="wt-mb-xs-3 wt-text-body-01">
                Set where you live, what language you speak, and the currency you use. <a class="wt-text-link" href="https://www.etsy.com/help/article/493" target="_blank">Learn more.</a>
            </p>

                <div id="locale-picker-sections-wrap">
                <!--
                <div id="locale_picker_region_code" class="locale_picker_section wt-pb-xs-3 wt-text-left-xs wt-b-xs-none">

                    <label class="wt-label wt-pb-xs-1" for="locale-overlay-select-region_code">Region</label>
                    <div class="wt-select wt-text-body-01">
                        <select id="locale-overlay-select-region_code" name="region_code" class="wt-select__element">
                                <option value="AU" >Australia</option>
                                <option value="CA" >Canada</option>
                                <option value="FR" >France</option>
                                <option value="DE" >Germany</option>
                                <option value="GR" >Greece</option>
                                <option value="IN" >India</option>
                                <option value="IE" >Ireland</option>
                                <option value="IT" >Italy</option>
                                <option value="JP" >Japan</option>
                                <option value="NZ" >New Zealand</option>
                                <option value="PL" >Poland</option>
                                <option value="PT" >Portugal</option>
                                <option value="ES" >Spain</option>
                                <option value="SE" >Sweden</option>
                                <option value="NL" >The Netherlands</option>
                                <option value="GB" >United Kingdom</option>
                                <option value="US" >United States</option>
                            <optgroup label="&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;">
                                <option value="AF" >Afghanistan</option>
                                <option value="AX" >Åland Islands</option>
                                <option value="AL" >Albania</option>
                                <option value="DZ" >Algeria</option>
                                <option value="AS" >American Samoa</option>
                                <option value="AD" >Andorra</option>
                                <option value="AO" >Angola</option>
                                <option value="AI" >Anguilla</option>
                                <option value="AG" >Antigua and Barbuda</option>
                                <option value="AR" >Argentina</option>
                                <option value="AM" >Armenia</option>
                                <option value="AW" >Aruba</option>
                                <option value="AU" >Australia</option>
                                <option value="AT" >Austria</option>
                                <option value="AZ" >Azerbaijan</option>
                                <option value="BS" >Bahamas</option>
                                <option value="BH" >Bahrain</option>
                                <option value="BD" >Bangladesh</option>
                                <option value="BB" >Barbados</option>
                                <option value="BE" >Belgium</option>
                                <option value="BZ" >Belize</option>
                                <option value="BJ" >Benin</option>
                                <option value="BM" >Bermuda</option>
                                <option value="BT" >Bhutan</option>
                                <option value="BO" >Bolivia</option>
                                <option value="BA" >Bosnia and Herzegovina</option>
                                <option value="BW" >Botswana</option>
                                <option value="BV" >Bouvet Island</option>
                                <option value="BR" >Brazil</option>
                                <option value="IO" >British Indian Ocean Territory</option>
                                <option value="VG" >British Virgin Islands</option>
                                <option value="BN" >Brunei</option>
                                <option value="BG" >Bulgaria</option>
                                <option value="BF" >Burkina Faso</option>
                                <option value="BI" >Burundi</option>
                                <option value="KH" >Cambodia</option>
                                <option value="CM" >Cameroon</option>
                                <option value="CA" >Canada</option>
                                <option value="CV" >Cape Verde</option>
                                <option value="KY" >Cayman Islands</option>
                                <option value="CF" >Central African Republic</option>
                                <option value="TD" >Chad</option>
                                <option value="CL" >Chile</option>
                                <option value="CN" >China</option>
                                <option value="CX" >Christmas Island</option>
                                <option value="CC" >Cocos (Keeling) Islands</option>
                                <option value="CO" >Colombia</option>
                                <option value="KM" >Comoros</option>
                                <option value="CG" >Congo, Republic of</option>
                                <option value="CK" >Cook Islands</option>
                                <option value="CR" >Costa Rica</option>
                                <option value="HR" >Croatia</option>
                                <option value="CW" >Curaçao</option>
                                <option value="CY" >Cyprus</option>
                                <option value="CZ" >Czech Republic</option>
                                <option value="DK" >Denmark</option>
                                <option value="DJ" >Djibouti</option>
                                <option value="DM" >Dominica</option>
                                <option value="DO" >Dominican Republic</option>
                                <option value="EC" >Ecuador</option>
                                <option value="EG" >Egypt</option>
                                <option value="SV" >El Salvador</option>
                                <option value="GQ" >Equatorial Guinea</option>
                                <option value="ER" >Eritrea</option>
                                <option value="EE" >Estonia</option>
                                <option value="ET" >Ethiopia</option>
                                <option value="FK" >Falkland Islands (Malvinas)</option>
                                <option value="FO" >Faroe Islands</option>
                                <option value="FJ" >Fiji</option>
                                <option value="FI" >Finland</option>
                                <option value="FR" >France</option>
                                <option value="GF" >French Guiana</option>
                                <option value="PF" >French Polynesia</option>
                                <option value="TF" >French Southern Territories</option>
                                <option value="GA" >Gabon</option>
                                <option value="GM" >Gambia</option>
                                <option value="GE" >Georgia</option>
                                <option value="DE" >Germany</option>
                                <option value="GH" >Ghana</option>
                                <option value="GI" >Gibraltar</option>
                                <option value="GR" >Greece</option>
                                <option value="GL" >Greenland</option>
                                <option value="GD" >Grenada</option>
                                <option value="GP" >Guadeloupe</option>
                                <option value="GU" >Guam</option>
                                <option value="GT" >Guatemala</option>
                                <option value="GG" >Guernsey</option>
                                <option value="GN" >Guinea</option>
                                <option value="GW" >Guinea-Bissau</option>
                                <option value="GY" >Guyana</option>
                                <option value="HT" >Haiti</option>
                                <option value="HM" >Heard Island and McDonald Islands</option>
                                <option value="VA" >Holy See (Vatican City State)</option>
                                <option value="HN" >Honduras</option>
                                <option value="HK" >Hong Kong</option>
                                <option value="HU" >Hungary</option>
                                <option value="IS" >Iceland</option>
                                <option value="IN" >India</option>
                                <option value="ID" >Indonesia</option>
                                <option value="IQ" >Iraq</option>
                                <option value="IE" >Ireland</option>
                                <option value="IM" >Isle of Man</option>
                                <option value="IL" >Israel</option>
                                <option value="IT" >Italy</option>
                                <option value="IC" >Ivory Coast</option>
                                <option value="JM" >Jamaica</option>
                                <option value="JP" >Japan</option>
                                <option value="JE" >Jersey</option>
                                <option value="JO" >Jordan</option>
                                <option value="KZ" >Kazakhstan</option>
                                <option value="KE" >Kenya</option>
                                <option value="KI" >Kiribati</option>
                                <option value="KV" >Kosovo</option>
                                <option value="KW" >Kuwait</option>
                                <option value="KG" >Kyrgyzstan</option>
                                <option value="LA" >Laos</option>
                                <option value="LV" >Latvia</option>
                                <option value="LB" >Lebanon</option>
                                <option value="LS" >Lesotho</option>
                                <option value="LR" >Liberia</option>
                                <option value="LY" >Libya</option>
                                <option value="LI" >Liechtenstein</option>
                                <option value="LT" >Lithuania</option>
                                <option value="LU" >Luxembourg</option>
                                <option value="MO" >Macao</option>
                                <option value="MK" >Macedonia</option>
                                <option value="MG" >Madagascar</option>
                                <option value="MW" >Malawi</option>
                                <option value="MY" >Malaysia</option>
                                <option value="MV" >Maldives</option>
                                <option value="ML" >Mali</option>
                                <option value="MT" >Malta</option>
                                <option value="MH" >Marshall Islands</option>
                                <option value="MQ" >Martinique</option>
                                <option value="MR" >Mauritania</option>
                                <option value="MU" >Mauritius</option>
                                <option value="YT" >Mayotte</option>
                                <option value="MX" >Mexico</option>
                                <option value="FM" >Micronesia, Federated States of</option>
                                <option value="MD" >Moldova</option>
                                <option value="MC" >Monaco</option>
                                <option value="MN" >Mongolia</option>
                                <option value="ME" >Montenegro</option>
                                <option value="MS" >Montserrat</option>
                                <option value="MA" >Morocco</option>
                                <option value="MZ" >Mozambique</option>
                                <option value="MM" >Myanmar (Burma)</option>
                                <option value="NA" >Namibia</option>
                                <option value="NR" >Nauru</option>
                                <option value="NP" >Nepal</option>
                                <option value="AN" >Netherlands Antilles</option>
                                <option value="NC" >New Caledonia</option>
                                <option value="NZ" >New Zealand</option>
                                <option value="NI" >Nicaragua</option>
                                <option value="NE" >Niger</option>
                                <option value="NG" >Nigeria</option>
                                <option value="NU" >Niue</option>
                                <option value="NF" >Norfolk Island</option>
                                <option value="MP" >Northern Mariana Islands</option>
                                <option value="NO" >Norway</option>
                                <option value="OM" >Oman</option>
                                <option value="PK" >Pakistan</option>
                                <option value="PW" >Palau</option>
                                <option value="PS" >Palestinian Territory, Occupied</option>
                                <option value="PA" >Panama</option>
                                <option value="PG" >Papua New Guinea</option>
                                <option value="PY" >Paraguay</option>
                                <option value="PE" selected="selected">Peru</option>
                                <option value="PH" >Philippines</option>
                                <option value="PL" >Poland</option>
                                <option value="PT" >Portugal</option>
                                <option value="PR" >Puerto Rico</option>
                                <option value="QA" >Qatar</option>
                                <option value="RE" >Reunion</option>
                                <option value="RO" >Romania</option>
                                <option value="RW" >Rwanda</option>
                                <option value="SH" >Saint Helena</option>
                                <option value="KN" >Saint Kitts and Nevis</option>
                                <option value="LC" >Saint Lucia</option>
                                <option value="MF" >Saint Martin (French part)</option>
                                <option value="PM" >Saint Pierre and Miquelon</option>
                                <option value="VC" >Saint Vincent and the Grenadines</option>
                                <option value="WS" >Samoa</option>
                                <option value="SM" >San Marino</option>
                                <option value="ST" >Sao Tome and Principe</option>
                                <option value="SA" >Saudi Arabia</option>
                                <option value="SN" >Senegal</option>
                                <option value="RS" >Serbia</option>
                                <option value="SC" >Seychelles</option>
                                <option value="SL" >Sierra Leone</option>
                                <option value="SG" >Singapore</option>
                                <option value="SX" >Sint Maarten (Dutch part)</option>
                                <option value="SK" >Slovakia</option>
                                <option value="SI" >Slovenia</option>
                                <option value="SB" >Solomon Islands</option>
                                <option value="SO" >Somalia</option>
                                <option value="ZA" >South Africa</option>
                                <option value="GS" >South Georgia and the South Sandwich Islands</option>
                                <option value="KR" >South Korea</option>
                                <option value="SS" >South Sudan</option>
                                <option value="ES" >Spain</option>
                                <option value="LK" >Sri Lanka</option>
                                <option value="SD" >Sudan</option>
                                <option value="SR" >Suriname</option>
                                <option value="SJ" >Svalbard and Jan Mayen</option>
                                <option value="SZ" >Swaziland</option>
                                <option value="SE" >Sweden</option>
                                <option value="CH" >Switzerland</option>
                                <option value="TW" >Taiwan</option>
                                <option value="TJ" >Tajikistan</option>
                                <option value="TZ" >Tanzania</option>
                                <option value="TH" >Thailand</option>
                                <option value="NL" >The Netherlands</option>
                                <option value="TL" >Timor-Leste</option>
                                <option value="TG" >Togo</option>
                                <option value="TK" >Tokelau</option>
                                <option value="TO" >Tonga</option>
                                <option value="TT" >Trinidad</option>
                                <option value="TN" >Tunisia</option>
                                <option value="TR" >Türkiye</option>
                                <option value="TM" >Turkmenistan</option>
                                <option value="TC" >Turks and Caicos Islands</option>
                                <option value="TV" >Tuvalu</option>
                                <option value="UG" >Uganda</option>
                                <option value="UA" >Ukraine</option>
                                <option value="AE" >United Arab Emirates</option>
                                <option value="GB" >United Kingdom</option>
                                <option value="US" >United States</option>
                                <option value="UM" >United States Minor Outlying Islands</option>
                                <option value="UY" >Uruguay</option>
                                <option value="VI" >U.S. Virgin Islands</option>
                                <option value="UZ" >Uzbekistan</option>
                                <option value="VU" >Vanuatu</option>
                                <option value="VE" >Venezuela</option>
                                <option value="VN" >Vietnam</option>
                                <option value="WF" >Wallis and Futuna</option>
                                <option value="EH" >Western Sahara</option>
                                <option value="YE" >Yemen</option>
                                <option value="CD" >Zaire (Democratic Republic of Congo)</option>
                                <option value="ZM" >Zambia</option>
                                <option value="ZW" >Zimbabwe</option>
                            </optgroup>
                        </select>
                    </div>
                </div>
                <div id="locale_picker_language_code" class="locale_picker_section wt-pb-xs-3 wt-text-left-xs wt-b-xs-none">

                    <label class="wt-label wt-pb-xs-1" for="locale-overlay-select-language_code">Language</label>
                    <div class="wt-select wt-text-body-01">
                        <select id="locale-overlay-select-language_code" name="language_code" class="wt-select__element">
                                <option value="de" >Deutsch</option>
                                <option value="en-GB" >English (UK)</option>
                                <option value="en-IN" >English (IN)</option>
                                <option value="en-US" selected="selected">English (US)</option>
                                <option value="es" >Español</option>
                                <option value="fr" >Français</option>
                                <option value="it" >Italiano</option>
                                <option value="ja" >日本語</option>
                                <option value="nl" >Nederlands</option>
                                <option value="pl" >Polski</option>
                                <option value="pt" >Português</option>
                                <option value="ru" >Русский</option>
                                <option value="sv" >Svenska</option>
                        </select>
                    </div>
                </div>
                <div id="locale_picker_currency_code" class="locale_picker_section wt-pb-xs-3 wt-text-left-xs wt-b-xs-none">

                    <label class="wt-label wt-pb-xs-1" for="locale-overlay-select-currency_code">Currency</label>
                    <div class="wt-select wt-text-body-01">
                        <select id="locale-overlay-select-currency_code" name="currency_code" class="wt-select__element">
                                <option value="USD" selected="selected">$ United States Dollar (USD)</option>
                                <option value="CAD" >$ Canadian Dollar (CAD)</option>
                                <option value="EUR" >€ Euro (EUR)</option>
                                <option value="GBP" >£ British Pound (GBP)</option>
                                <option value="AUD" >$ Australian Dollar (AUD)</option>
                                <option value="JPY" >¥ Japanese Yen (JPY)</option>
                                <option value="CNY" >¥ Chinese Yuan (CNY)</option>
                                <option value="CZK" >Kč Czech Koruna (CZK)</option>
                                <option value="DKK" >kr Danish Krone (DKK)</option>
                                <option value="HKD" >$ Hong Kong Dollar (HKD)</option>
                                <option value="HUF" >Ft Hungarian Forint (HUF)</option>
                                <option value="INR" >₹ Indian Rupee (INR)</option>
                                <option value="IDR" >Rp Indonesian Rupiah (IDR)</option>
                                <option value="ILS" >₪ Israeli Shekel (ILS)</option>
                                <option value="MYR" >RM Malaysian Ringgit (MYR)</option>
                                <option value="MXN" >$ Mexican Peso (MXN)</option>
                                <option value="MAD" >DH Moroccan Dirham (MAD)</option>
                                <option value="NZD" >$ New Zealand Dollar (NZD)</option>
                                <option value="NOK" >kr Norwegian Krone (NOK)</option>
                                <option value="PHP" >₱ Philippine Peso (PHP)</option>
                                <option value="SGD" >$ Singapore Dollar (SGD)</option>
                                <option value="VND" >₫ Vietnamese Dong (VND)</option>
                                <option value="ZAR" >R South African Rand (ZAR)</option>
                                <option value="SEK" >kr Swedish Krona (SEK)</option>
                                <option value="CHF" >Swiss Franc (CHF)</option>
                                <option value="THB" >฿ Thai Baht (THB)</option>
                                <option value="TWD" >NT$ Taiwan New Dollar (TWD)</option>
                                <option value="TRY" >₺ Turkish Lira (TRY)</option>
                                <option value="PLN" >zł Polish Zloty (PLN)</option>
                                <option value="BRL" >R$ Brazilian Real (BRL)</option>
                        </select>
                    </div>
                </div>
                -->
                </div>
            <div class="wt-overlay__footer wt-justify-content-flex-end">
                <div class="wt-overlay__footer__action">
                    <a  type="button" data-wt-overlay-close
                        
                        class="wt-btn wt-btn--outline wt-mb-xs-1 wt-mb-md-0 wt-mr-md-1" name="cancel">

                        Cancel
                        <div class="wt-spinner wt-spinner--01" role="alert" aria-live="assertive">
                            <span class="etsy-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle fill="transparent" cx="12" cy="12" r="10"/></svg></span>
                            Loading
                        </div>

                    </a>
                    <button class="wt-btn wt-btn--filled" action-type="primary" type="submit" name="save" id="locale-overlay-save">
                        Save
                        <div class="wt-spinner wt-spinner--01" role="alert" aria-live="assertive">
                            <span class="etsy-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle fill="transparent" cx="12" cy="12" r="10"/></svg></span>
                            Loading
                        </div>
                    </button>
                </div>
            </div>
        </form>

    </div>
</div>


    </footer>
</div>

        <div
    data-gdpr-consent-prompt
>
    <div
    id="gdpr-privacy-settings"
    class="wt-overlay wt-text-left-xs"
    style="z-index: 1001;"
    aria-labelledby="gdpr-full-settings-overlay-title"
    aria-hidden="true"
    role="dialog"
    data-gdpr-settings-overlay
    data-wt-overlay
>
    <div class="wt-overlay__modal gdpr-overlay-view" data-overlay-modal>
        <div class="wt-overlay__header gdpr-overlay-header">
            <h3 class="wt-text-heading" id="gdpr-full-settings-overlay-title">
               Privacy Settings
            </h3>
        </div>


        <div class="gdpr-overlay-body wt-pb-xl-2 wt-pb-lg-2 wt-pb-md-2 wt-pb-sm-2 wt-pb-xs-2">
            <div>
    <div data-section="intro">
        <p class="wt-text-caption wt-mb-xs-1">
            
                Etsy uses cookies and similar technologies to give you a better experience,
                enabling things like:
            
        </p>
        <ul class="wt-text-caption wt-ml-xs-2 wt-mb-xs-2">
            <li>
                basic site functions
            </li>
            <li>
                ensuring secure, safe transactions
            </li>
            <li>
                secure account login
            </li>
            <li>
                remembering account, browser, and regional preferences
            </li>
            <li>
                remembering privacy and security settings
            </li>
            <li>
                analysing site traffic and usage
            </li>
            <li>
                personalized search, content, and recommendations
            </li>
            <li>
                helping sellers understand their audience
            </li>
            <li>
                showing relevant, targeted ads on and off Etsy
            </li>
        </ul>
        <p class="wt-text-caption wt-line-height-tight wt-text-link">
            
                Detailed information can be found in Etsy's <a class="wt-text-link" href="https://www.etsy.com/legal/cookies-and-tracking-technologies">
                Cookies &amp; Similar Technologies Policy</a> and our
                <a class="wt-text-link" href="https://www.etsy.com/legal/privacy">Privacy Policy</a>.
            
        </p>
    </div>

    <div class="wt-pt-xl-6 wt-display-flex-xl wt-pt-lg-6 wt-display-flex-lg wt-pt-md-6 wt-display-flex-md wt-pt-sm-6 wt-display-flex-sm wt-pt-xs-6 wt-display-flex-xs" data-section="cookies">
        <div class="wt-flex-xl-5 wt-flex-lg-5 wt-flex-md-5 wt-flex-sm-5 wt-flex-xs-5">
            <h2 class="wt-text-title-01 wt-mb-xs-4 wt-break-word" id="settings-title-cookies">
                
                    Required Cookies & Technologies
                
            </h2>
            <p class="wt-text-caption wt-mb-xs-2">
                
                    Some of the technologies we use are necessary for critical functions like security and site
                    integrity, account authentication, security and privacy preferences, internal site usage and
                    maintenance data, and to make the site work correctly for browsing and transactions.
                
            </p>
        </div>
        <div class="wt-position-right">
            <div class="wt-text-caption">Always on</div>
        </div>
    </div>

    <div class="wt-pt-xl-6 wt-display-flex-xl wt-pt-lg-6 wt-display-flex-lg wt-pt-md-6 wt-display-flex-md wt-pt-sm-6 wt-display-flex-sm wt-pt-xs-6 wt-display-flex-xs" data-section="gdpr_tp">
        <div class="wt-flex-xl-5 wt-flex-lg-5 wt-flex-md-5 wt-flex-sm-5 wt-flex-xs-5">
            <h2 class="wt-text-title-01 wt-mb-xs-4 wt-break-word">Personalized Advertising</h2>
<p class="wt-text-caption wt-mb-xs-2">To enable personalized advertising (like interest-based ads), we may share your data with our marketing and advertising partners using cookies and other technologies. Those partners may have their own information they’ve collected about you. Turning off the personalized advertising setting won’t stop you from seeing Etsy ads, but it may make the ads you see less relevant or more repetitive.</p>
<p class="wt-text-caption wt-mb-xs-2"> Personalized advertising may be considered a “sale” or “sharing” of information under California and other state privacy laws, and you may have a right to opt out. Turning off personalized advertising allows you to exercise your right to opt out. Learn more in our <a class="wt-text-link" href="https://www.etsy.com/legal/privacy/">Privacy Policy.</a>, <a class="wt-text-link" href="https://help.etsy.com/hc/en-us/articles/360042433614-How-to-Opt-out-of-Personalized-Advertising">Help Center</a>, and <a class="wt-text-link" href="https://www.etsy.com/legal/cookies">Cookies &amp; Similar Technologies Policy</a>.</p>
        </div>
        <div class="wt-flex-xl-1 wt-flex-lg-1 wt-flex-md-1 wt-flex-sm-1 wt-flex-xs-1">
            <div class="wt-display-flex-xl wt-display-flex-lg wt-display-flex-md wt-display-flex-sm wt-display-flex-xs wt-nudge-b-4">
                <label for="gdpr_tp" class="wt-text-caption wt-pt-xl-1 wt-pr-xl-2 wt-pt-lg-1 wt-pr-lg-2 wt-pt-md-1 wt-pr-md-2 wt-pt-sm-1 wt-pr-sm-2 wt-pt-xs-1 wt-pr-xs-2 wt-nudge-t-3" data-gdpr-toggle-label aria-hidden="true">
                        On
                </label>
                <input
                    class="wt-switch wt-switch--small"
                    type="checkbox"
                    name="Advertising"
                    id="gdpr_tp"
                    checked
                    
                    data-gdpr-toggle
                    data-checked-label="On"
                    data-unchecked-label="Off">
                <label class="wt-switch__toggle" for="gdpr_tp" aria-hidden="true"></label>
            </div>
        </div>
    </div>
</div>
        </div>

        <div class="wt-overlay__footer wt-align-items-center">
            <div class="wt-overlay__footer__cancel">
            </div>
            <div class="wt-overlay__footer__action">
                <div class="wt-display-flex-xl wt-flex-direction-row-xl wt-display-flex-lg wt-flex-direction-row-lg wt-display-flex-md wt-flex-direction-row-md wt-display-flex-sm wt-flex-direction-column-sm wt-display-flex-xs wt-flex-direction-column-xs">
                    <div class="wt-pr-xl-7 wt-pt-xl-2 wt-pr-lg-7 wt-pt-lg-2 wt-pr-md-7 wt-pt-md-2 wt-pb-sm-4 wt-pb-xs-2 wt-horizontal-center wt-display-none" data-saving-indicator>
                        <div class="wt-spinner wt-spinner--01 wt-display-inline-block wt-vertical-align-middle">
                            <span class="etsy-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle fill="transparent" cx="12" cy="12" r="10"/></svg></span>
                        </div>
                    </div>
                    <div class="wt-pr-xl-7 wt-pr-lg-7 wt-pr-lg-2 wt-pr-md-7 wt-pr-md-2 wt-pb-sm-4 wt-pb-xs-2 wt-horizontal-center wt-display-none" data-saved-indicator>
                        <span class="etsy-icon wt-icon--smaller-xs wt-mt-xs-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.202 4.145A.5.5 0 0 1 19.909 4.145L20.999 5.234A.5.5 0 0 1 21.025 5.913L9.767 19.104A1 1 0 0 1 8.207 19.055L2.849 11.92A.5.5 0 0 1 2.896 11.265L4.004 10.158A.5.5 0 0 1 4.71 10.158L8.95 14.398z"/></svg></span>
                        <span class="wt-display-inline-block wt-vertical-align-middle wt-text-body-01 wt-pl-xs-1 wt-mt-xs-2">
                            Saved
                        </span>
                    </div>
                    <div>
                        <button data-wt-overlay-close class="wt-btn wt-btn--primary wt-pl-xs-8 wt-pr-xs-8 wt-pl-sm-10 wt-pr-sm-10 wt-pl-md-3 wt-pr-md-3 wt-pl-lg-3 wt-pr-lg-3 wt-pl-xl-3 wt-pr-xl-3 wt-pl-tv-3 wt-pr-tv-3">
                            <p class="wt-pl-xs-10 wt-pr-xs-10 wt-pl-sm-10 wt-pr-sm-10 wt-pl-md-0 wt-pr-md-0 wt-pl-lg-0 wt-pr-lg-0 wt-pl-xl-0 wt-pr-xl-0 wt-pl-tv-0 wt-pr-tv-0">
                                Done
                            </p>
                        </button>
                    </div>

                </div>
            </div>
        </div>
    </div>
</div>

    <script type="text/html" data-gdpr-consent-success-alert>
        <div class="wt-alert wt-alert--success-02 wt-alert--fixed-floating wt-alert--fixed-bottom wt-mb-xs-4">
            <div class="wt-display-flex-xs wt-justify-content-center wt-align-items-center">
                <p class="wt-text-body-01 wt-text-center-xs">
                    Privacy settings saved
                </p>
            </div>
        </div>
    </script>
</div>

        <div data-dialog-content>
            
        </div>

        <div id="wt-portals"></div>

        <div id="etsy-modal-container" aria-hidden="true"></div>


        <div id="google-tag-manager-container" aria-hidden="true">
            <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">
        window.dataLayer = [
    {
        "tp_consent": "yes",
        "Language": "en-US",
        "Region": "PE",
        "Currency": "USD",
        "UAID": "-knX3sTz25tcKwfzRTza9fpS2vu1",
        "DetectedRegion": "PE",
        "uuid": 1798149356,
        "request_start_time": 1798149356,
        "fbp": "fb.1.1798149097853.2939589826617525",
        "snapClientIp": "38.25.101.31",
        "snapUserAgent": "Mozilla\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\/537.36 (KHTML, like Gecko) Chrome\/159.0.0.0 Safari\/537.36 Edg\/159.0.0.0"
    }
];
    </script>

    <noscript><iframe src="//www.googletagmanager.com/ns.html?id=GTM-KWW5SS"
                    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <script nonce='2EpxRe8ra4H5x4kagoqWdF4H'>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        '//www.googletagmanager.com/gtm.js?id='+i+dl;var n=d.querySelector('[nonce]');
        n&&j.setAttribute('nonce',n.nonce||n.getAttribute('nonce'));f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-KWW5SS');</script>
        </div>

        

        <script type='text/javascript' nonce='2EpxRe8ra4H5x4kagoqWdF4H'>
    window.__etsy_logging=window.__etsy_logging||{perf:{}};window.__etsy_logging.url="\/\/www.etsy.com\/bcn\/beacon";window.__etsy_logging.defaults={"ab":{"xplat.runtime_config_service.ramp":["on","x","b4354c"],"fastly.cdn_experiment_framework_aa":["off","m","79b68d"],"gearman.artificial_latency":["off","x","ebfaf0"],"neu_runtime_tracing_always_on":["off","x","106c3b"],"neu_runtime_tracing":["off","w","6631e5"],"structured_data_attributes_order_dependent":["on","x","691833"],"disambiguate_usd_outside_usa":["ineligible","e","c8897d"],"price.listing_card_migration":["on","x","4001da"],"fulfillment_eml.subsidy_experiment.user_segment":["ineligible","e","e8eeb9"],"fulfillment_eml.subsidy_experiment.guest_segment":["ineligible","e","b4225b"],"perso_engine.recs.ssq_on_web_u2l_version_internal":["on","x","4a8ed2"],"google_tag_manager":["on","x","43dc13"],"web_performance.lp_prefetch.operational_killswitch":["on","x","80b545"],"ranking\/search.experience.prefetch_lp_with_speculation_rules":["on","x","d81b2d"],"web_performance.lp_prefetch.hover_delay":["delay_1000ms","x","f29ca0"],"design_systems.token_experiment_refresh":["on","x","53ea11"],"site_chrome\/buyer_to_seller_navbar_signed_out":["ineligible","e","0efe99"],"ranking\/search.smu.genir_autosuggest_rollback_web":["ineligible","e","73953c"],"ranking\/search.smu.genir_autosuggest_v9_web":["off","x","3715f3"],"ranking\/search.smu.genir_autosuggest_v8_5_web":["v8_5","x","11a807"],"search.android.mu_trending_searches":["ineligible","e","6cc594"],"lingtools\/trending_searches.gcp":["on","x","5cfa03"],"site_chrome\/buyer_to_seller_navbar_signed_in":["ineligible","e","67649b"],"ranking\/search.experience.local_in_zero_pane_v1":["ineligible","e","0fc58a"],"ltv_tactics.cd_1560_sitewide_gdpr_consent":["on","x","479852"],"web_performance.lp_prefetch.listing":["off","x","60e808"],"neu_listing_page_streaming_head":["on","x","f5a77c"],"builda_scss":["sasquatch","x","96bd82"],"dmcc.web":["ineligible","e","30c28a"],"dmcc.ios":["ineligible","e","b16020"],"dmcc.android":["ineligible","e","016210"],"dmcc.web.calc":["ineligible","e","9496d8"],"dmcc.ios.calc":["ineligible","e","7b5a92"],"dmcc.android.calc":["ineligible","e","b40bbd"],"dmcc.web.v2":["ineligible","e","4c0832"],"dmcc.ios.v2":["ineligible","e","00bd81"],"dmcc.android.v2":["ineligible","e","6eaef8"],"gcs_image_reads":["on","x","b7a48f"],"web_deals.translate_nav_recs":["on","x","f054b7"],"ranking\/search.experience.trending_query_on_search_bar_placeholder_desktop":["ineligible","e","23dfc1"],"privacy.cookie_banner.locale_check_bypass":["off","x","fcce6e"],"searchx.4q18.dwell_time_as_backend_event":["off","x","d3826b"],"cow_layer\/desktop_lp_evolved_favoriting_v2":["ineligible","e","2ca26f"],"persistent_experiment.q1_2027":["on","w","7dd422"],"lp.desktop_baseline_bundled_ia":["on","w","93b9db"],"holiday_2026.ilp_arrives_by_badge":["ineligible","e","669ce9"],"checkout.guest_buy_it_now":["off","x","7ee406"],"bx_made_for_you.boe_gpsr_buyer_display.web":["off","w","6e67fd"],"coreloc.vat_inclusive_cart_prices":["on","x","b53ef8"],"coreloc.vat_inclusive_prices_lp_sidebar_cart_operational":["off","x","c814cc"],"ranking\/ads.prolist.complementary_listing_cart_signed_in_out_llm_full_v3":["ineligible","e","5ca83d"],"ranking\/ads.prolist.complementary_listing_cart_signedout_v3":["ineligible","e","661873"],"mlg.collection_recs_ba_embedding_v1_5":["on","x","200472"],"ads\/takerate.lp_ads_row_expansion.desktop":["ineligible","e","cad35c"],"neu_streaming_head":["on","x","0124a4"],"international_platform.total_price_experiment.dach.ios":["ineligible","e","e2a53c"],"international_platform.total_price_experiment.dach.android":["ineligible","e","63f015"],"international_platform.total_price_experiment.dach.web":["ineligible","e","413dd0"],"buyer_x.android_squad.show_generated_summaries_v1":["ineligible","e","d3beb3"],"perso_custo.item_preview":["on","x","6b60e6"],"buyer_x.android_squad.reviews_human_connection":["ineligible","e","35881a"],"fulfillment_ml.ml_predicted_acceptance_scan.uk.operational":["on","x","74db8e"],"fulfillment_ml.ml_predicted_acceptance_scan.uk.experiment_web":["prod","x","9a5255"],"fulfillment_ml.ml_predicted_acceptance_scan.uk.experiment_mobile":["ineligible","e","865516"],"fulfillment_platform.edd_cart_caching.web":["edd_and_arizona_cache","x","e313fc"],"fulfillment_platform.edd_cart_caching.mobile":["ineligible","e","ffb947"],"orders_ml.arrival_v1":["ineligible","e","ea88b5"],"orders_ml.louise_v1":["ineligible","e","5441ed"],"orders_ml.pytorch_min_edd_v1":["ineligible","e","f8f087"],"orders_ml.domestic_country_level_edd":["on","x","d52425"],"local_pe.q3_2026.checkout.browser.traffic_split":["on","x","af22c4"],"checkout\/checkout_team.cart_payment_simplification_desktop":["simplified_express","x","d56184"],"checkout\/paypal_smart_button_desktop":["ineligible","e","07b533"],"checkout\/paypal_smart_button_mweb":["ineligible","e","643355"],"mobile_dynamic_config.iphone.ApplePayPaymentMethods.Girocard":["ineligible","e","fbb78b"],"mobile_dynamic_config.iphone.ApplePayPaymentMethods.CartesBancaires":["ineligible","e","47f399"],"checkout\/google_pay_on_web_v2":["on","x","cbf24c"],"checkout\/bin_confidence":["show_cc","x","990cfd"],"checkout.klarna_us_price_bands_v2":["ineligible","e","658ea6"],"checkout.klarna_uk_price_bands_v2":["ineligible","e","81fc37"],"checkout.klarna_au_price_bands_v2":["ineligible","e","c26c1c"],"checkout.klarna_ca_price_bands_v2":["ineligible","e","437a0f"],"checkout.checkout_legal_disclosures_cleanup":["on","x","c2bfd2"],"fulfillment_ml.ml_predicted_acceptance_scan.ups_fedex.experiment_web":["on","x","6ef73d"],"fulfillment_ml.ml_predicted_acceptance_scan.ups_fedex.experiment_mobile":["ineligible","e","81c794"],"fulfillment_ml.usps_route_predictor.web":["on","x","7f6b44"],"fulfillment_ml.usps_route_predictor.mobile":["ineligible","e","5a1b77"],"fulfillment_ml.single_edd_display":["off","x","376660"],"considerios.simplify_review_names":["ineligible","e","09be33"],"buyer_x.android_squad.simplify_review_names":["ineligible","e","e4aae8"],"buyer_x.android_squad.appreciation_carousels_buyer_privacy":["on","x","02383f"],"checkout\/covid_shipping_restrictions":["ineligible","e","153e2d"],"navx.always_images_in_l2":["off","x","d6d388"],"ranking\/search.experience.refinement_pills_in_autosuggest":["ineligible","e","2a2140"],"ranking\/search.experience.trending_searches_in_zero_pane_v2":["on","x","cdb259"],"ranking\/search.smu.autosuggest_enrichments_web":["ineligible","e","91116a"],"cnc.remove_atc_mweb":["ineligible","e","699ff5"],"listing_page\/gift_teaser_ingress_desktop_filtered":["on","w","68d48b"],"api.ab_bubbling_experiment.browser_flag.listzilla_get_listing_state":["ineligible","e","f05e23"],"listing_page\/desktop_shop_rating_histogram_hover":["on","x","bd4718"],"ranking\/search.experience.hide_gift_mode_icon_in_search_bar":["on","x","e9669c"],"dynamic_experiments.Merch_JewelrySale25_SkinnyBanner_test_v3":["ineligible","e","89c994"],"dynamic_experiments.Merch_JewelrySale25_SkinnyBanner_test":["ineligible","e","6ff9d7"],"dynamic_experiments.Merch_DDGSkinnyBanner24_V2_test":["ineligible","e","8e97c7"],"dynamic_experiments.Merch_DDGSkinnyBanner24_test":["ineligible","e","5a291a"],"dynamic_experiments.Merch_LaborDay24_Link_test":["ineligible","e","63a995"],"dynamic_experiments.Merch_FDAY24_GiftTeaser_test":["ineligible","e","18d6f7"],"dynamic_experiments.Merch_GiftMode24_Teaser_test":["ineligible","e","3ad555"],"merch_browse_paths.show_wedding_trends_on_nav_v2":["wedding-guide","x","412432"],"navx.fnb_gift_cards_multivariate":["ineligible","e","0fd1cc"],"chops.vintage_node_global_nav":["on","x","e93182"],"app_home.fandoms_nav_web_try2":["interests","w","8fdf44"],"ranking\/recs.custom_candidates_signal_ranker_v4":["ineligible","e","9b2405"],"ranking\/recs.custom_candidates_signal_ranker_v0":["ineligible","e","3eae86"],"listing_page\/desktop_baseline_quantity":["on","x","ce11a6"],"listing_process.how_its_made_properties.use_module_classifier":["on","x","a5aaed"],"search.use_dark_cluster":["off","x","335bf8"],"search.force_x":["off","x","697d9b"],"site_chrome\/fullstory\/use_track_event":["ineligible","e","ae465c"],"google_tag_manager_async":["off","x","7585d0"],"recs_systems.enable_recs_tracking_delivered_events":["on","x","a94bcf"],"cnc.streamlined_sign_in_desktop_v2":["off","x","920c5c"],"polyfills":["on","x","db574b"],"polyfill_experiment_4":["no_filtering","x","0e8409"],"web_components.mustache_filter_request":["on","x","fa4665"],"inventory.buy_box_reader_page_load_reload_parity":["on","x","0292de"],"qualtrics_survey":["ineligible","e","c3c730"],"qualtrics_survey_non_en":["ineligible","e","5fec45"],"content_moderation.report_item.desktop":["on","x","4dfa1d"],"growth_regx.simplify_review_names":["on","x","cf921e"],"collections.privacy_clearer_setting_description":["on","x","412fbc"],"prodperfect\/monthly_data_capture":["off","x","137afb"],"experience_quality.web.pilot":["off","x","c0800e"],"eu_cookie_nag":["ineligible","e","f8045f"],"privacy.cookie_banner.should_load_async":["off","x","4dd48a"],"privacy.cookie_banner.should_wait_for_consent_ui":["off","x","768189"],"ranking\/search.experience.footer_persistent_ship_to_filter":["on","x","1ddf5e"],"seller_platform_web.buyer_inquiry":["off","x","ee9de4"],"seller_platform_web.seller_local_time":["ineligible","e","98a5ac"],"seller_platform_web.item_detail_overlay":["ineligible","e","cf46a1"],"buyer_promise.issue_resolution.fee_avoidance_v2":["ineligible","e","3a7a9c"],"risk_experience.buyer_email_verification":["ineligible","e","4f296d"],"gifting.gnav_desktop_flyout":["ineligible","e","55be9d"]},"inMultistepAuthentication":false,"user_id":null,"page_guid":"105aa489539a.0fc6635f75fb81bc545b.00","page_guid_source":"guid-source-generated","version":1,"request_uuid":"EuKSFFeu31_TWiZ2n9KGPz9l5Gc6","cdn-provider":"fastly","header_fingerprint":"nualc","header_signature":"17cd303611e038fcd50d38d91e131f27","ip_org":"Win Peru","ref":"","loc":"http:\/\/www.etsy.com\/listing\/4570646531\/woodworker-gift-t-shirt-carpenter-diy?ls=s&ga_order=most_relevant&ga_search_type=all&ga_view_type=gallery&ga_search_query=shirt+gifts&ref=sr_gallery-1-9&sr_prefetch=1&pf_from=search&pro=1&bes=1&sts=1&content_source=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%253ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788&organic_search_click=1&logging_key=dd3808d4-8ec9-4f1b-b65b-28eab38f9e8d%3ALT5a95ea465b7b5ff04e6995b73d66f8cb6c479788","locale_currency_code":"USD","pref_language":"en-US","region":"PE","detected_currency_code":"USD","detected_language":"en-US","detected_region":"PE","accept-languages":"en-US,en","ga_client_id":"GA1.1.1386480772.1798149100","isWhiteListedMobileDevice":false,"isMobileRequestIgnoreCookie":false,"isMobileRequest":false,"isMobileDevice":false,"isMobileSupported":false,"isTabletSupported":false,"isTouch":false,"isEtsyApp":false,"isPreviewRequest":false,"isChromeInstantRequest":false,"isMozPrefetchRequest":false,"isTestAccount":false,"isSupportLogin":false,"isInternal":false,"isInWebView":false,"isBot":false,"urlRef":"sr_gallery-1-9","isSyntheticTest":false,"ebid":"Vbv_pgNIO1b3QO93oBooa0aIQhwkHK1s","event_source":"web","browser_id":"-knX3sTz25tcKwfzRTza9fpS2vu1","gdpr_tp":1,"gdpr_p":1,"legacy_p":3,"legacy_tp":3,"cmp_p":true,"cmp_tp":true,"device_identifier":{"source":"existing_uaid_cookie","value":"-knX3sTz25tcKwfzRTza9fpS2vu1"},"page_time":525,"load_strategy":"page_navigation"};
    !function(e,t){var n=e.__etsy_logging,o=n.url,i=n.firedEvents,r=n.defaults,s=r.ab||{},a=n.bots.botCheck,c=n.bots.isBot;n.mergeObject=function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e};!r.ref&&(r.ref=t.referrer),!r.loc&&(r.loc=e.location.href),!r.webkit_page_visibility&&(r.webkit_page_visibility=t.webkitVisibilityState),!r.event_source&&(r.event_source="web"),r.event_logger="frontend",r.isIosApp&&!0===r.isIosApp?r.event_source="ios":r.isAndroidApp&&!0===r.isAndroidApp&&(r.event_source="android"),a.length>0&&(r.botCheck=r.botCheck||[],r.botCheck=r.botCheck.concat(a)),r.isBot=c,t.wasDiscarded&&(r.was_discarded=!0);var v=function(t){if(e.XMLHttpRequest){var n=new XMLHttpRequest;n.open("POST",o,!0),n.send(JSON.stringify(t))}};n.updateLoc=function(e){e!==r.loc&&(r.ref=r.loc,r.loc=e)},n.adminPublishEvent=function(n){"function"==typeof e.CustomEvent&&t.dispatchEvent(new CustomEvent("eventpipeEvent",{detail:n})),i.push(n)},n.sendEvents=function(t,i){var a=r;if("perf"===i){var c={event_logger:i};n.asyncAb&&(c.ab=n.mergeObject({},n.asyncAb,s)),a=n.mergeObject({},r,c)}var f={events:t,shared:a};e.navigator&&"function"==typeof e.navigator.sendBeacon?function(t){t.events.forEach((function(e){e.attempted_send_beacon=!0})),e.navigator.sendBeacon(o,JSON.stringify(t))||(t.events.forEach((function(e){e.send_beacon_failed=!0})),v(t))}(f):v(f),n.adminPublishEvent(f)}}(window,document);
</script>
<script type='text/javascript' nonce='2EpxRe8ra4H5x4kagoqWdF4H'>window.__etsy_logging.perf.event={"attributes":{"guid":"105aa4895eaf.ad8e0efc7c566c6aa6d2.00","event_name":"perf","event_logger":"perf","page_type":"view_listing","device_type":"Desktop","browser_name":"Edge","browser_version":"159.0.4402.78","ip_city":"Lima","ip_region":"LMA","ip_country_code":"PE","is_external_landing":0}};!function(e,t){if(!t.hidden&&navigator&&"function"==typeof navigator.sendBeacon&&void 0!==e.PerformanceObserver&&"onpagehide"in e){var n=e.__etsy_logging||{},r=n.perf||{},i=n.url,o=n.defaults,a=r.event,s=n.sendEvents,c=0===Object.keys(r).length,u=e.webVitals||{},d=n.mergeObject,l=r.skipLoggingEvent,_=r.keepPerfObserverActive,f=null,m=0,p=!1,g=null,v=e.PerformanceObserver.supportedEntryTypes;if(!c&&i&&o&&a&&s){var y,h=r.MARK_MEASURE_PREFIX||"_etsy_mark_measure_",b=function(e,n){var r=function(e){var n=t.createElement("a");n.href=e;var r=n.pathname.split(".");return r[r.length-1]||""}(e);return/jpe?g|png|svg|gif|webp|avif/i.test(r)?"image":/eot|woff2?|ttf/i.test(r)?"font":"js"===r?"js":"css"===r?"css":"xmlhttprequest"===n||"fetch"===n?"xhr":"unknown"},T=function(e){return Math.round(e<Math.pow(2,64)-1?e:0)},S=function(e,t,n){e[t]=(e[t]||0)+n},E=["clientrtt","clienttt","cdntime","origin"],k=function(e,n,r){var i=null,o=null;if(n.transferSize>0)for(var a=0;a<n.serverTiming.length;a++){var s=n.serverTiming[a];e.i_etsystatic_cdn||"cdn"!==s.name?"cache_status"===s.name&&(o=s.description):i=s.description}var c=null,u=null;if(o){var d="image"===r?"cdn_image_caching":"cdn_css_caching";e[d]||(e[d]={miss:0,hit:0}),c=0===o.indexOf("HIT"),u=0===o.indexOf("MISS"),c&&(e[d].hit+=1),u&&(e[d].miss+=1)}"image"===r&&(i&&(e.i_etsystatic_cdn=i),function(e,n,r,i){f||(f={},t.querySelectorAll("img[data-perf-group]").forEach((function(e){e.currentSrc&&(f[e.currentSrc]=e)})));var o=f[n.name];if(o){var a=o.dataset.perfGroup;e.categorized_images||(e.categorized_images=[]);var s={category:a,duration:T(n.duration),encodedBodySize:T(n.encodedBodySize),transferSize:T(n.transferSize),width:o.width,height:o.height};if(n.transferSize>0){(r||i)&&(s.cdn_hit=r);for(var c=0;c<n.serverTiming.length;c++){var u=n.serverTiming[c];-1!==E.indexOf(u.name)&&(s[u.name]=T(u.duration))}}e.categorized_images.push(s)}}(e,n,c,u))},w=function(e){var t=e.match(/^(?:https?:\/\/)?(?:www\.)?([a-z0-9-.]*etsy(?:static)?(?:cloud)?\.com)/i);return t?t[1]:null},x=function(e,t,n){t&&n&&(e.http_protocols=e.http_protocols||{},e.http_protocols[n]=e.http_protocols[n]||[],-1===e.http_protocols[n].indexOf(t)&&e.http_protocols[n].push(t))},z=function(e){var t={nav_start:T(e.navigationStart||e.startTime),activation_start:T(e.activationStart||0),fetch_start:T(e.fetchStart),dns_start:T(e.domainLookupStart),dns_end:T(e.domainLookupEnd),connect_start:T(e.connectStart),connect_end:T(e.connectEnd),interim_response_start:T(e.firstInterimResponseStart||0),final_response_headers_start:T(e.finalResponseHeadersStart||0),request_start:T(e.requestStart),response_start:T(e.responseStart),response_end:T(e.responseEnd),dom_completed:T(e.domComplete),dom_interactive:T(e.domInteractive),secure_connect_start:T(e.secureConnectionStart)||null,loaded_start:T(e.loadEventStart)||null,loaded_end:T(e.loadEventEnd)||null,dom_content_loaded_start:T(e.domContentLoadedEventStart)||null,dom_content_loaded_end:T(e.domContentLoadedEventEnd)||null,html_tx_size:T(e.transferSize),html_enc_size:T(e.encodedBodySize),html_dec_size:T(e.decodedBodySize),type:e.type};return e.redirectStart&&(t.redirect_start=T(e.redirectStart)),e.redirectEnd&&(t.redirect_end=T(e.redirectEnd)),e.redirectCount&&(t.redirect_count=e.redirectCount),t},L=function(e,t){0===t.name.lastIndexOf(h,0)&&(e[0===t.name.lastIndexOf(h+"async_spec_",0)?t.name.substring(h.length):t.name]=T("mark"===t.entryType?t.startTime:t.duration));return e},O=function(e,t){var n=t.entries||[];return e.layout_shift=Math.round(1e3*t.value)/1e3,e.layout_shift_count=n.length,delete e.layout_shift_elements,n.forEach((function(t){t.value<=.05||(e.layout_shift_elements=e.layout_shift_elements||[],e.layout_shift_elements.push({value:t.value,elements:(t.sources||[]).filter((function(e){return!!e.node})).map((function(e){return{className:e.node.classList&&Array.prototype.slice.call(e.node.classList).join(" "),tagName:e.node.tagName,id:e.node.id}}))}))})),e},C=function(e){if(!e)return 0;for(var t=0,n=0,r=e.children.length;n<r;n++)t=Math.max(t,C(e.children[n]));return t+1},P=null,B="_etsy_buffered_probe",I=function(e){for(var t=0;t<e.length;t++)if(e[t].name===B)return void(y=!0)},M={resource:function(e,t){var n=b(t.name,t.initiatorType);if("unknown"===n)return e;var r=w(t.name),i=r?"etsy":"third";if("css"===n&&"etsy"===i){if(e.etsy_css_urls||(e.etsy_css_urls=[]),-1!==e.etsy_css_urls.indexOf(t.name))return e.count_etsy_css_dup_req=(e.count_etsy_css_dup_req||0)+1,e;e.etsy_css_urls.push(t.name)}"image"===n&&"etsy"===i&&("img0.etsystatic.com"===r?S(e,"img0_count",1):"img1.etsystatic.com"===r&&S(e,"img1_count",1)),x(e,t.nextHopProtocol,r),function(e,t,n,r){var i=t.contentEncoding;if(("css"===n||"js"===n)&&i&&r&&0!==t.transferSize){var o=e.static_assets_content_encoding=e.static_assets_content_encoding||{},a=o[n]=o[n]||{},s=a[i]=a[i]||{};S(s,"count",1),S(s,"decoded_bytes",T(t.decodedBodySize)),S(s,"encoded_bytes",T(t.encodedBodySize))}}(e,t,n,r),"etsy"===i&&t.serverTiming&&("css"===n||"image"===n&&"i.etsystatic.com"===r)&&k(e,t,n);var o="sum_"+i+"_"+n+"_enc_bytes",a="sum_"+i+"_"+n+"_tx_bytes",s="sum_"+i+"_"+n+"_dur",c="count_"+i+"_"+n+"_req";return S(e,"sum_"+i+"_"+n+"_bytes",T(t.decodedBodySize)),S(e,o,T(t.encodedBodySize)),S(e,a,T(t.transferSize)),S(e,s,T(t.duration)),S(e,c,1),e},paint:function(e,t){return e[t.name.replace(/-/g,"_")]=T(t.startTime),e},longtask:function(e,t){return S(e,"long_tasks_count",1),S(e,"long_tasks_dur",T(t.duration)),e},mark:L,measure:L,element:function(e,t){return e.element_timings||(e.element_timings={}),e.element_timings[t.identifier]=t.renderTime,e},"long-animation-frame":function(e,t){if(e.loaf_entries||(e.loaf_entries=[]),e.loaf_entries.length>=3)return e;var n={start:T(t.startTime),duration:T(t.duration),blockingDuration:T(t.blockingDuration)},r=t.scripts.slice().sort((function(e,t){return t.duration-e.duration}))[0];if(r){var i=r.invoker||r.name;n.longestScript={invokerType:r.invokerType||r.type,duration:T(r.duration),invoker:i.substring(0,1024),sourceURL:r.sourceURL||null}}return e.loaf_entries.push(n),e}},N=function(e){var t=[],n=e.reduce((function(e,n){if("entryType"in n){if(Object.prototype.hasOwnProperty.call(M,n.entryType))return M[n.entryType](e,n);if("layout-shift"===n.entryType)return t.push(n),e;if("navigation"===n.entryType)return r.t=!0,x(e,n.nextHopProtocol,w(n.name)),d(e,z(n))}else if("name"in n){if("INP"===n.name)return function(e,t){return e.interaction_next_paint=t.value,t.attribution&&(e.interaction_next_paint_element=t.attribution.interactionTarget,e.interaction_next_paint_time=T(t.attribution.interactionTime),e.interaction_next_paint_type=t.attribution.interactionType,e.interaction_next_paint_loadstate=t.attribution.loadState),e}(e,n);if("LCP"===n.name)return function(e,t){var n=t.entries[0];return e.largest_contentful_paint=T(n.renderTime||n.loadTime),e.largest_contentful_paint_type=n.renderTime?"renderTime":"loadTime",n.element?(e.largest_contentful_paint_element={className:n.element.classList&&Array.prototype.slice.call(n.element.classList).join(" "),tagName:n.element.tagName,url:n.url},t.attribution.lcpResourceEntry&&(e.largest_contentful_paint_element.resource_size=T(t.attribution.lcpResourceEntry.encodedBodySize))):delete e.largest_contentful_paint_element,e.lcp_element_render_delay=T(t.attribution.elementRenderDelay),e.lcp_resource_load_delay=T(t.attribution.resourceLoadDelay),e.lcp_resource_load_time=T(t.attribution.resourceLoadDuration),e}(e,n)}return e}),{}),i=function(e){var t=null,n=0,r=[];return e.filter((function(e){return!e.hadRecentInput})).sort((function(e,t){return e.startTime-t.startTime})).forEach((function(e){var i=r[0],o=r[r.length-1];n&&i&&o&&e.startTime-o.startTime<1e3&&e.startTime-i.startTime<5e3?(n+=e.value,r.push(e)):(n=e.value,r=[e]),(!t||n>t.value)&&(t={value:n,entries:r})})),t}(t);return i&&O(n,i),n},R=function(){var n=N(r.e);if(r.e=[],r.t||(n.unixTimingNavigation=!0,d(n,z(e.performance.timing))),function(e){e.dom_count_server=m,e.dom_count_client=t.getElementsByTagName("*").length,e.dom_max_depth=C(t.documentElement)}(n),function(e){var t=navigator;t.connection&&t.connection.effectiveType&&(e.effective_connection_type=t.connection.effectiveType),t.deviceMemory&&(e.device_memory=t.deviceMemory),t.hardwareConcurrency&&(e.hardware_concurrency=t.hardwareConcurrency),t.webdriver&&(e.webdriver=t.webdriver),t.userAgent&&(e.fe_user_agent=t.userAgent)}(n),function(e){if("function"!=typeof performance.getSpeculations)return e;var t;try{t=performance.getSpeculations()}catch(t){return e.speculations={error:t&&t.name},e}if(!t)return e;var n=t.navigations||[],r=t.preloads||[];if(0===n.length&&0===r.length)return e;var i={},o=0;r.forEach((function(e){var t=e.as||"unknown";S(i,t,1),null===e.used&&(o+=1)})),e.speculations={navigations_count:n.length,preloads_by_type:i,preloads_unused_count:o,preloads_count:r.length}}(n),g&&O(n,g),v){n.observer_types=v;var i=(P&&(I(P.takeRecords()),P.disconnect(),P=null),void 0!==y&&"function"==typeof performance.clearMarks&&performance.clearMarks(B),y);void 0!==i&&(n.observer_buffered_supported=i),-1!==v.indexOf("layout-shift")&&(n.layout_shift=n.layout_shift||0,n.layout_shift_count=n.layout_shift_count||0),-1!==v.indexOf("longtask")&&(n.long_tasks_count=n.long_tasks_count||0,n.long_tasks_dur=n.long_tasks_dur||0)}return p&&(n.is_persisted=!0),r.vm_hostname&&(n.vm_hostname=r.vm_hostname),n};!function(){var n=function(e){r.e.length&&(r.e=r.e.concat(e))};if(e.addEventListener("pageshow",(function(e){e.persisted&&(p=!0)})),u.onINP&&u.onINP(n,{reportAllChanges:!0}),u.onLCP&&u.onLCP(n),u.onCLS&&u.onCLS((function(e){g=e}),{reportAllChanges:!0}),v&&-1!==v.indexOf("long-animation-frame")){var i=new PerformanceObserver((function(e){e.getEntries().forEach((function(e){e.duration>150&&e.firstUIEventTimestamp>0&&n(e)}))}));i.observe({type:"long-animation-frame",buffered:!0})}if(!l){!function(){if(v&&-1!==v.indexOf("mark")&&"function"==typeof performance.mark){try{performance.mark(B)}catch(e){return}y=!1;try{(P=new PerformanceObserver((function(e){I(e.getEntries()),y&&P&&(P.disconnect(),P=null)}))).observe({type:"mark",buffered:!0})}catch(e){P=null}}}();var c,f,h=(c=function(e){if(!t.hidden||"on_vischange"===e){var n=R();_||(r.o.disconnect(),i&&i.disconnect()),n[e]=!0,function(e){var n=d(e,a.attributes);n.beacon_send_time=0===n.nav_start?T(performance.now()):(new Date).getTime(),n.page_time=o.page_time,t.dispatchEvent(new CustomEvent("perfDataSent",{detail:n})),s([n],"perf")}(n)}},f=!1,function(){f||(f=!0,c.apply(this,arguments))}),b="complete"===t.readyState?setTimeout((function(){h("on_loadtimeout")}),2e4):setTimeout((function(){h("on_fallbacktimeout")}),6e4);t.addEventListener("readystatechange",(function(){"interactive"===t.readyState&&(m=t.getElementsByTagName("*").length)})),e.addEventListener("load",(function(){clearTimeout(b),b=setTimeout((function(){h("on_loadtimeout")}),2e4)})),e.addEventListener("pagehide",(function(){h("on_unload")})),t.addEventListener("visibilitychange",(function(){t.hidden&&h("on_vischange")}))}}(),r.logger={getMetricsFromQueue:N}}else n.eventpipe&&n.eventpipe.logEvent&&n.eventpipe.logEvent({event_name:"perf_beacon_not_fired",missing_global_perf_data:c,missing_post_url:!i,missing_defaults:!o,missing_perf_event:!a,missing_send_events:!s})}}(window,document);;</script>
<script type='text/javascript' nonce='2EpxRe8ra4H5x4kagoqWdF4H'>window.__etsy_logging.eventpipe.primary_complement={"attributes":{"guid":"105aa4895eab.dfd8e4cd6deef2614be1.00","event_name":"view_listing_complementary","event_logger":"frontend","primary_complement":true}};!function(e){var t=e.__etsy_logging,i=t.eventpipe,n=i.primary_complement,o=t.defaults.page_guid,r=t.sendEvents,a=i.q,c=void 0,d=[],h=0,u="frontend",l="perf";function g(){var e,t,i=(h++).toString(16);return o.substr(0,o.length-2)+((t=2-(e=i).length)>0?new Array(t+1).join("0")+e:e)}function v(e){e.guid=g(),c&&(clearTimeout(c),c=void 0),d.push(e),c=setTimeout((function(){r(d,u),d=[]}),50)}!function(t){var i=document.documentElement;i&&(i.clientWidth&&(t.viewport_width=i.clientWidth),i.clientHeight&&(t.viewport_height=i.clientHeight));var n=e.screen;n&&(n.height&&(t.screen_height=n.height),n.width&&(t.screen_width=n.width)),e.devicePixelRatio&&(t.device_pixel_ratio=e.devicePixelRatio),e.orientation&&(t.orientation=e.orientation),e.matchMedia&&(t.dark_mode_enabled=e.matchMedia("(prefers-color-scheme: dark)").matches)}(n.attributes),v(n.attributes),i.logEvent=v,i.logEventImmediately=function(e){var t="perf"===e.event_name?l:u;e.guid=g(),r([e],t)},a.forEach((function(e){v(e)}))}(window);</script>

        

        

        

            <script nonce="2EpxRe8ra4H5x4kagoqWdF4H">if(window.console){console.log("Is code your craft? https://careers.etsy.com")}</script>
    </body>
</html>
