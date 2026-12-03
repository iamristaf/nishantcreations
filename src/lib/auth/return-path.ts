export function accountReturnPath(value: string | undefined) {
  if (value === "/contact#support" || value === "/submit/form" ||
      value && /^\/account\/requests\/(support|manuscripts)(\/[a-f0-9]{24})?$/.test(value)) return value;
  return "/account";
}
