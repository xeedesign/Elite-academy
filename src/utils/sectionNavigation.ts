export function getCourseAnchorId(courseId: string) {
  return courseId;
}

export function getCourseAnchorPath(courseId: string) {
  return `/courses#${getCourseAnchorId(courseId)}`;
}

export function getServiceAnchorId(serviceId: string) {
  if (serviceId === 'self-assessment') return 'self-assessment-tax-returns';
  if (serviceId === 'year-end-corp-tax') return 'year-end-accounts-corporation-tax';
  return serviceId;
}

export function getServiceAnchorPath(serviceId: string) {
  return `/uk-accounting#${getServiceAnchorId(serviceId)}`;
}
