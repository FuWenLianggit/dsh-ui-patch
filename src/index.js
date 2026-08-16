// dsh-ui-patch: HOST half — mount anchor only; every fix lives in the client half.
export const name = 'ui-patch'

export function apply(ctx) {
  // The host half contributes nothing; the client half injects the overlay CSS.
  void ctx
}
