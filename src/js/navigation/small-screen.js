/**
 * Small screen navigation
 */
import stickyHeader from '../sticky-header';

const smallScreenNav = {
    /**
     * Initialization
     */
    init() {
        // The max window width where the small screen navigation is shown
        const width = 1024;

        // Select elements
        const html = document.documentElement;
        const button = document.querySelector('.js-ssNavBtn');
        const nav = document.querySelector('.js-navBar');
        const dropdowns = document.querySelectorAll('.js-dropdown');

        /**
         * Close the small screen navigation and undo everything opening it changed
         */
        function closeNav() {
            nav.dataset.open = 'no';
            button.classList.remove('is-active');
            button.setAttribute('aria-expanded', 'false');
            html.classList.remove('menu-open');
        }

        /**
         * Function to toggle showing and hiding the small screen navigation
         */
        function toggleNav() {
            if (nav.dataset.open === 'yes') {
                // Hide the menu
                closeNav();
            } else {
                // Show the menu
                // Lock the page scroll and bring back a hidden (or still sliding) sticky
                // header first so that the button position is measured where it will stay
                html.classList.add('menu-open');
                stickyHeader.showImmediately();
                nav.dataset.open = 'yes';
                button.classList.add('is-active');
                button.setAttribute('aria-expanded', 'true');
                // Set the offset position for the menu
                const buttonPosition =
                    button.getBoundingClientRect().top + button.offsetHeight;
                nav.style.setProperty('--navbar-offset', `${buttonPosition}px`);
            }
        }

        if (button !== null) {
            // Small screen nav menu (hamburger) button click
            button.addEventListener('click', (e) => {
                e.preventDefault();
                toggleNav();
            });

            // Close the open menu with the Escape key and return focus to the menu button
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && nav.dataset.open === 'yes') {
                    closeNav();
                    button.focus();
                }
            });

            // Make sure that the navigation gets displayed if the window resizes.
            // If you resize to make the small screen nav display, show and hide the nav,
            // and then resize so that regular nav should show, the regular nav doesn't show
            // because there are inline styles on the nav to hide it.
            // We do this by clearing out any inline CSS styles so that the styles
            // from the stylesheet are used.
            window.addEventListener('resize', () => {
                if (window.innerWidth >= width) {
                    nav.style.display = '';
                    nav.style.opacity = '';
                    // Reset the open state as well. Only dropping the scroll lock left
                    // the button, its ARIA state and data-open stuck open, so the menu
                    // came back open (unlocked) when resizing back down.
                    closeNav();
                }
            });
        }

        Array.from(dropdowns).forEach((dropdown) => {
            dropdown.addEventListener('click', (e) => {
                if (window.innerWidth <= width) {
                    e.preventDefault();
                    const link = e.currentTarget;
                    link.classList.toggle('is-active');
                    link.parentElement.classList.toggle('is-active');

                    // Keep the ARIA state in sync with the open state so that screen
                    // readers can reach the items in a submenu opened by tapping.
                    const isOpen = link.classList.contains('is-active');
                    link.setAttribute(
                        'aria-expanded',
                        isOpen ? 'true' : 'false',
                    );
                    const submenu = link.parentElement.querySelector(
                        ':scope > .js-dropdownMenu',
                    );
                    if (submenu) {
                        submenu.setAttribute(
                            'aria-hidden',
                            isOpen ? 'false' : 'true',
                        );
                    }
                }
            });
        });
    },
};

export default smallScreenNav;
