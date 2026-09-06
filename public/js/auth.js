// Auth helper script for LibrAspire

const API_BASE = '/api/v1';

// Redirect helper
function redirect(path) {
  window.location.href = path;
}

// Get user profile data
function getLocalUser() {
  const userJson = localStorage.getItem('user');
  if (!userJson) return null;
  try {
    return JSON.parse(userJson);
  } catch (e) {
    return null;
  }
}

// Get JWT token
function getLocalToken() {
  return localStorage.getItem('token');
}

// Check authorization on page load
function guardRoute(requiredRole = null) {
  const token = getLocalToken();
  const user = getLocalUser();

  if (!token || !user) {
    localStorage.clear();
    redirect('/login.html');
    return null;
  }

  if (requiredRole && user.role !== requiredRole) {
    // If mismatch, redirect to respective dashboard
    if (user.role === 'LIBRARIAN') {
      redirect('/admin/dashboard.html');
    } else {
      redirect('/member/dashboard.html');
    }
    return null;
  }

  return { token, user };
}

// Perform logout
async function logout() {
  const token = getLocalToken();
  if (token) {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
    } catch (e) {
      console.error('Logout error:', e);
    }
  }
  localStorage.clear();
  redirect('/login.html');
}

// Add logout trigger to any element with data-logout attribute
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-logout], a[href*="logout"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  });

  // Display user's name on elements with data-user-name attribute
  const user = getLocalUser();
  if (user) {
    document.querySelectorAll('[data-user-name]').forEach(el => {
      el.textContent = user.member ? user.member.fullName : 'Administrator';
    });
    document.querySelectorAll('[data-user-email]').forEach(el => {
      el.textContent = user.email;
    });
    document.querySelectorAll('[data-user-role]').forEach(el => {
      el.textContent = user.role;
    });
    document.querySelectorAll('[data-member-number]').forEach(el => {
      if (user.member) {
        el.textContent = user.member.memberNumber;
      }
    });

    // Handle mobile navigation for Admin and Member Portals
    if (user.role === 'LIBRARIAN' || user.role === 'MEMBER') {
      const header = document.querySelector('header');
      if (header) {
        const leftDiv = header.querySelector('.flex.items-center');
        if (leftDiv && !leftDiv.querySelector('button.md\\:hidden')) {
          const btn = document.createElement('button');
          btn.className = 'md:hidden text-text-secondary hover:text-primary p-sm rounded-full hover:bg-surface-container transition-colors mr-sm no-print';
          btn.id = 'mobileMenuBtn';
          btn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
          leftDiv.insertBefore(btn, leftDiv.firstChild);
        } else if (leftDiv) {
          const existingBtn = leftDiv.querySelector('button.md\\:hidden');
          if (existingBtn) existingBtn.id = 'mobileMenuBtn';
        }
      }

      const sidebar = document.querySelector('nav');
      const menuBtn = document.getElementById('mobileMenuBtn');
      if (sidebar && menuBtn) {
        menuBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const isOpen = sidebar.classList.contains('flex') && !sidebar.classList.contains('hidden');
          if (isOpen) {
            sidebar.classList.remove('flex');
            sidebar.classList.add('hidden');
          } else {
            sidebar.classList.remove('hidden');
            sidebar.classList.add('flex');
            sidebar.classList.add('shadow-2xl', 'z-50', 'w-[260px]');
          }
        });

        document.addEventListener('click', (e) => {
          if (window.innerWidth < 768) {
            if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
              sidebar.classList.remove('flex');
              sidebar.classList.add('hidden');
            }
          }
        });
      }
    }
  }
});
